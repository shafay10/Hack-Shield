"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AlertCircle, Mail, User } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"
import { useAuth } from "@/contexts/auth-context"

export function LoginForm() {
  const router = useRouter()
  const { toast } = useToast()
  const { signIn, isLoading: authLoading } = useAuth()
  const [identifier, setIdentifier] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      const result = await signIn(identifier, password)

      if (result.success) {
        toast({
          title: "Login successful",
          description: "Welcome back!",
        })
      } else {
        setError(result.error || "Invalid email/username or password. Please try again.")
      }
    } catch (error) {
      setError("An unexpected error occurred. Please try again.")
      console.error("Login error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const isEmail = identifier.includes("@")
  const isFormLoading = isLoading || authLoading

  // Show loading spinner while auth service is initializing
  if (authLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-400"></div>
        <span className="ml-3 text-white">Initializing...</span>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-red-500/20 border border-red-500/50 p-3 rounded-md flex items-start gap-2">
          <AlertCircle className="h-5 w-5 text-red-400 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-white">{error}</p>
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="identifier" className="text-white flex items-center gap-2">
          {isEmail ? <Mail className="h-4 w-4" /> : <User className="h-4 w-4" />}
          Email or Username
        </Label>
        <Input
          id="identifier"
          type="text"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          placeholder="Enter your email or username"
          required
          disabled={isFormLoading}
          className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-purple-400 focus:ring-purple-400 disabled:opacity-50"
        />
        <p className="text-xs text-gray-400">You can use either your email address or username to sign in</p>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="password" className="text-white">
            Password
          </Label>
          <Button variant="link" className="p-0 h-auto text-purple-400 text-xs hover:text-purple-300">
            Forgot password?
          </Button>
        </div>
        <Input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          required
          disabled={isFormLoading}
          className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-purple-400 focus:ring-purple-400 disabled:opacity-50"
        />
      </div>

      <Button
        type="submit"
        className="w-full bg-purple-600 hover:bg-purple-700 text-white border-0 disabled:opacity-50"
        disabled={isFormLoading}
      >
        {isFormLoading ? "Signing in..." : "Sign In"}
      </Button>
    </form>
  )
}
