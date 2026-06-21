"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"
import { Shield } from "lucide-react"

export default function QuickLoginPage() {
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const handleEmployeeLogin = () => {
    setIsLoading(true)

    try {
      // Create a simple employee user object
      const user = {
        id: "1",
        name: "John Smith",
        username: "john.smith",
        department: "IT",
        level: 2,
        xp: 150,
        avatar: "JS",
        isAdmin: false,
        isAuthenticated: true,
        loginTime: Date.now(),
      }

      // Store in localStorage
      localStorage.setItem("hackshield_user", JSON.stringify(user))

      toast({
        title: "Login Successful!",
        description: "Redirecting to employee dashboard...",
      })

      // Hard redirect to dashboard
      window.location.href = "/employee-dashboard"
    } catch (error) {
      console.error("Login error:", error)
      toast({
        title: "Login Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleAdminLogin = () => {
    setIsLoading(true)

    try {
      // Create a simple admin user object
      const user = {
        id: "admin1",
        name: "Admin User",
        username: "admin",
        email: "admin@hackshield.com",
        department: "Administration",
        level: 10,
        xp: 1000,
        avatar: "A",
        isAdmin: true,
        isAuthenticated: true,
        loginTime: Date.now(),
      }

      // Store in localStorage
      localStorage.setItem("hackshield_user", JSON.stringify(user))

      toast({
        title: "Admin Login Successful!",
        description: "Redirecting to admin dashboard...",
      })

      // Hard redirect to admin dashboard
      window.location.href = "/admin-dashboard"
    } catch (error) {
      console.error("Login error:", error)
      toast({
        title: "Login Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const clearAllData = () => {
    try {
      localStorage.clear()
      toast({
        title: "All Data Cleared",
        description: "All local storage data has been cleared.",
      })
    } catch (error) {
      console.error("Error clearing data:", error)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto bg-purple-600 p-3 rounded-full w-16 h-16 flex items-center justify-center mb-4">
            <Shield className="h-8 w-8 text-white" />
          </div>
          <CardTitle className="text-2xl">Emergency Access</CardTitle>
          <p className="text-gray-500 mt-2">Use these buttons to bypass normal authentication</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            <Button onClick={handleEmployeeLogin} className="bg-blue-600 hover:bg-blue-700" disabled={isLoading}>
              {isLoading ? "Loading..." : "Login as Employee (John Smith)"}
            </Button>

            <Button onClick={handleAdminLogin} className="bg-purple-600 hover:bg-purple-700" disabled={isLoading}>
              {isLoading ? "Loading..." : "Login as Admin"}
            </Button>

            <div className="border-t border-gray-200 my-4"></div>

            <Button onClick={clearAllData} variant="outline" className="border-red-300 text-red-600 hover:bg-red-50">
              Clear All Data
            </Button>
          </div>

          <div className="text-center text-sm text-gray-500 mt-4">
            <p>This is an emergency access page to bypass authentication issues.</p>
            <p className="mt-1">Use only for testing and troubleshooting.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
