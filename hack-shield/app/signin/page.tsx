"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Image from "next/image"
import { useToast } from "@/components/ui/use-toast"

export default function SignIn() {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }))
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Here you would typically make an API call to your authentication endpoint
      // For demo purposes, we'll use a mock authentication
      if (formData.email && formData.password) {
        // Mock successful authentication
        await new Promise((resolve) => setTimeout(resolve, 1000)) // Simulate API call
        
        // Store auth token or user data in localStorage/cookies if needed
        localStorage.setItem("isAuthenticated", "true")
        
        toast({
          title: "Success!",
          description: "Successfully signed in",
          variant: "default",
        })

        // Redirect to dashboard
        router.push("/dashboard")
      } else {
        throw new Error("Please fill in all fields")
      }
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to sign in",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-[#1a1333] via-purple-900 to-purple-600">
      <div className="w-full max-w-md px-8 py-12">
        <div className="flex flex-col items-center space-y-6 text-center">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Image
              src="/images/shield-logo.png"
              alt="Hack Shield Logo"
              width={40}
              height={40}
              className="dark:invert"
            />
            <h1 className="text-2xl font-bold text-white">Hack Shield</h1>
          </div>

          {/* Sign In Form */}
          <div className="w-full bg-purple-900/30 backdrop-blur-sm rounded-lg border border-purple-500/20 p-8">
            <h2 className="text-2xl font-bold text-white mb-2">Sign In</h2>
            <p className="text-purple-200 mb-6">Enter your credentials to access your account</p>

            <form onSubmit={onSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm text-white" htmlFor="email">
                  Email or Username
                </label>
                <Input
                  id="email"
                  placeholder="Enter your email or username"
                  type="text"
                  value={formData.email}
                  onChange={handleInputChange}
                  disabled={isLoading}
                  className="bg-purple-900/30 border-purple-500/30 text-white placeholder:text-purple-300"
                />
                <p className="text-xs text-purple-300">You can use either your email address or username to sign in</p>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <label className="text-sm text-white" htmlFor="password">
                    Password
                  </label>
                  <Link href="/forgot-password" className="text-sm text-purple-300 hover:text-purple-200">
                    Forgot password?
                  </Link>
                </div>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  disabled={isLoading}
                  className="bg-purple-900/30 border-purple-500/30 text-white"
                />
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white"
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </form>
          </div>

          <p className="text-purple-200">
            Don't have an account?{" "}
            <Link href="/signup" className="text-purple-300 hover:text-purple-200 underline underline-offset-4">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
