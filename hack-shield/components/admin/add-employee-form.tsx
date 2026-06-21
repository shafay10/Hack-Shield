"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"
import { supabase } from "@/lib/supabase"
import { UserPlus, RefreshCw, Eye, EyeOff } from "lucide-react"

interface AddEmployeeFormProps {
  onEmployeeAdded?: () => void
}

export function AddEmployeeForm({ onEmployeeAdded }: AddEmployeeFormProps) {
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    password: "",
    department: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  // Auto-generate username from full name
  const generateUsername = (name: string) => {
    return (
      name
        .toLowerCase()
        .replace(/\s+/g, ".")
        .replace(/[^a-z0-9.]/g, "") + Math.floor(Math.random() * 100)
    )
  }

  // Generate random secure password
  const generatePassword = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%"
    let password = ""
    for (let i = 0; i < 10; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return password
  }

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value
    setFormData((prev) => ({
      ...prev,
      fullName: name,
      username: name ? generateUsername(name) : "",
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.fullName || !formData.username || !formData.password || !formData.department) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    try {
      // Call Supabase function to add employee
      const { data, error } = await supabase.rpc("add_employee", {
        p_full_name: formData.fullName,
        p_username: formData.username,
        p_password: formData.password,
        p_department: formData.department,
      })

      if (error) throw error

      if (data?.success) {
        toast({
          title: "Success!",
          description: `${formData.fullName} has been added successfully`,
        })

        // Reset form
        setFormData({
          fullName: "",
          username: "",
          password: "",
          department: "",
        })

        // Notify parent component
        onEmployeeAdded?.()
      } else {
        throw new Error(data?.error || "Failed to add employee")
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to add employee",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md bg-purple-900/30 border-purple-500/30">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-purple-50">
          <UserPlus className="h-5 w-5" />
          Add New Employee
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fullName" className="text-purple-200">
              Full Name
            </Label>
            <Input
              id="fullName"
              value={formData.fullName}
              onChange={handleNameChange}
              placeholder="John Doe"
              className="bg-purple-800/40 border-purple-500/30 text-white placeholder:text-purple-300"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="department" className="text-purple-200">
              Department
            </Label>
            <Select
              value={formData.department}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, department: value }))}
            >
              <SelectTrigger className="bg-purple-800/40 border-purple-500/30 text-white">
                <SelectValue placeholder="Select department" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                <SelectItem value="IT">IT</SelectItem>
                <SelectItem value="HR">HR</SelectItem>
                <SelectItem value="Finance">Finance</SelectItem>
                <SelectItem value="Marketing">Marketing</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="username" className="text-purple-200">
              Username
            </Label>
            <Input
              id="username"
              value={formData.username}
              onChange={(e) => setFormData((prev) => ({ ...prev, username: e.target.value }))}
              placeholder="john.doe"
              className="bg-purple-800/40 border-purple-500/30 text-white placeholder:text-purple-300"
              required
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <Label htmlFor="password" className="text-purple-200">
                Password
              </Label>
              <Button
                type="button"
                variant="link"
                size="sm"
                onClick={() => setFormData((prev) => ({ ...prev, password: generatePassword() }))}
                className="h-auto p-0 text-xs text-purple-400 hover:text-purple-300"
              >
                <RefreshCw className="h-3 w-3 mr-1" />
                Generate
              </Button>
            </div>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))}
                placeholder="Password"
                className="bg-purple-800/40 border-purple-500/30 text-white placeholder:text-purple-300 pr-10"
                required
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4 text-purple-400" />
                ) : (
                  <Eye className="h-4 w-4 text-purple-400" />
                )}
              </Button>
            </div>
          </div>

          <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700" disabled={isLoading}>
            {isLoading ? (
              <>
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                Adding Employee...
              </>
            ) : (
              <>
                <UserPlus className="h-4 w-4 mr-2" />
                Add Employee
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
