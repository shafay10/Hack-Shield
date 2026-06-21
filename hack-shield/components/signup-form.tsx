"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AlertCircle } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"

export function SignUpForm() {
  const router = useRouter()
  const { toast } = useToast()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    // For demo, simulate a successful signup if the demo admin credentials are used
    if (email === "shieldhack696@gmail.com" && password === "HackShield@123") {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Save login status to localStorage
      localStorage.setItem("isLoggedIn", "true")
      localStorage.setItem("userRole", "admin")

      toast({
        title: "Account created",
        description: "Welcome to Hack Shield!",
      })

      // Redirect to admin dashboard
      router.push("/admin-dashboard")
    } else {
      // For demo, just show a message
      setError("Please use the demo credentials shown above.")
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-purple-800/30 p-6 rounded-lg border border-purple-500/20">
      {error && (
        <div className="bg-red-500/20 border border-red-500/50 p-3 rounded-md flex items-start gap-2">
          <AlertCircle className="h-5 w-5 text-red-400 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-white">{error}</p>
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="name" className="text-white">
          Full Name
        </Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Admin User"
          required
          className="bg-purple-800/40 border-purple-500/30 text-white"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email" className="text-white">
          Email
        </Label>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="admin@example.com"
          required
          className="bg-purple-800/40 border-purple-500/30 text-white"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="password" className="text-white">
          Password
        </Label>
        <Input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          required
          className="bg-purple-800/40 border-purple-500/30 text-white"
        />
      </div>

      <Button type="submit" className="w-full bg-purple-500 hover:bg-purple-600 text-white" disabled={isLoading}>
        {isLoading ? "Creating account..." : "Create account"}
      </Button>
    </form>
  )
}
