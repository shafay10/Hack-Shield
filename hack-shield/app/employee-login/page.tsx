"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Shield, User, Lock, ArrowRight, AlertCircle, Home } from "lucide-react"
import Link from "next/link"
import { login, employees, isAuthenticated } from "@/lib/simple-auth"

export default function EmployeeLoginPage() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [redirecting, setRedirecting] = useState(false)

  // Check if already logged in
  useEffect(() => {
    console.log("[EmployeeLogin] Checking authentication status")
    if (isAuthenticated()) {
      console.log("[EmployeeLogin] User already authenticated, redirecting to dashboard")
      setRedirecting(true)
      window.location.href = "/employee-dashboard"
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!username || !password) {
      setError("Please enter both username and password")
      return
    }

    setIsLoading(true)

    try {
      console.log(`[EmployeeLogin] Attempting login for: ${username}`)
      const result = login(username, password)

      if (result.success) {
        console.log("[EmployeeLogin] Login successful, redirecting to dashboard")
        setRedirecting(true)

        // Use a timeout to ensure state updates before navigation
        setTimeout(() => {
          window.location.href = "/employee-dashboard"
        }, 100)
      } else {
        console.log(`[EmployeeLogin] Login failed: ${result.error}`)
        setError(result.error || "Invalid username or password")
        setIsLoading(false)
      }
    } catch (error) {
      console.error("[EmployeeLogin] Login error:", error)
      setError("An error occurred. Please try again.")
      setIsLoading(false)
    }
  }

  const handleTestLogin = (testUsername: string) => {
    setUsername(testUsername)
    setPassword("password123")

    // Submit the form automatically
    setTimeout(() => {
      const form = document.querySelector("form")
      if (form) form.dispatchEvent(new Event("submit", { cancelable: true }))
    }, 100)
  }

  if (redirecting) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900/20 to-purple-900/5">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-purple-800 font-medium">Redirecting to dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900/20 to-purple-900/5 p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Logo and Title */}
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-purple-600 p-3 rounded-full">
              <Shield className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Hack Shield</h1>
          <p className="text-gray-600 mt-2">Employee Portal</p>
        </div>

        {/* Login Card */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-center text-gray-900">Employee Login</CardTitle>
            <p className="text-center text-sm text-gray-600">Sign in to access your security training dashboard</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700">
                  <AlertCircle className="h-4 w-4" />
                  <span className="text-sm">{error}</span>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="username" className="flex items-center gap-2 text-gray-700">
                  <User className="h-4 w-4" />
                  Username
                </Label>
                <Input
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  className="border-gray-300 focus:border-purple-500 focus:ring-purple-500"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="flex items-center gap-2 text-gray-700">
                  <Lock className="h-4 w-4" />
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="border-gray-300 focus:border-purple-500 focus:ring-purple-500"
                  required
                />
              </div>

              <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Signing In...
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </>
                )}
              </Button>
            </form>

            {/* Test Credentials */}
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm font-medium text-blue-900 mb-3">🧪 Employee Accounts:</p>
              <div className="space-y-2">
                {employees.map((emp) => (
                  <button
                    key={emp.id}
                    type="button"
                    onClick={() => handleTestLogin(emp.username)}
                    className="w-full text-left text-xs text-blue-700 hover:text-blue-900 hover:bg-blue-100 p-2 rounded transition-colors"
                  >
                    👤 {emp.name} ({emp.department}) - {emp.username} / password123
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-center">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-purple-600 hover:text-purple-700">
                <Home className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
