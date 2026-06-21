"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { UserPlus, X } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"

interface AddEmployeeModalProps {
  onEmployeeAdded: (employee: any) => void
}

export function AddEmployeeModal({ onEmployeeAdded }: AddEmployeeModalProps) {
  const { toast } = useToast()
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    department: "",
    username: "",
    password: "",
  })

  // Auto-generate username from name
  const generateUsername = (name: string) => {
    return name
      .toLowerCase()
      .replace(/\s+/g, ".")
      .replace(/[^a-z0-9.]/g, "")
  }

  // Generate random secure password
  const generatePassword = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
    let password = ""
    for (let i = 0; i < 8; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return password
  }

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value
    const username = name ? generateUsername(name) : ""
    setFormData((prev) => ({
      ...prev,
      name,
      username,
    }))
  }

  const handleGeneratePassword = () => {
    const newPassword = generatePassword()
    setFormData((prev) => ({ ...prev, password: newPassword }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.department || !formData.username) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      })
      return
    }

    // Generate password if not already generated
    const finalPassword = formData.password || generatePassword()

    try {
      // Generate unique ID
      const newId = `user-${Date.now()}`

      // Create new employee object
      const newEmployee = {
        id: newId,
        name: formData.name,
        department: formData.department,
        level: 1,
        xp: 0,
        avatar: formData.name
          .split(" ")
          .map((n) => n[0])
          .join("")
          .toUpperCase(),
        username: formData.username,
        password: finalPassword,
      }

      // Add to local storage for persistence
      const existingEmployees = JSON.parse(localStorage.getItem("employees") || "[]")
      const updatedEmployees = [...existingEmployees, newEmployee]
      localStorage.setItem("employees", JSON.stringify(updatedEmployees))

      // Update leaderboard users
      const existingLeaderboard = JSON.parse(localStorage.getItem("leaderboardUsers") || "[]")
      const leaderboardEntry = {
        id: newEmployee.id,
        name: newEmployee.name,
        department: newEmployee.department,
        level: newEmployee.level,
        xp: newEmployee.xp,
        avatar: newEmployee.avatar,
      }
      const updatedLeaderboard = [...existingLeaderboard, leaderboardEntry]
      localStorage.setItem("leaderboardUsers", JSON.stringify(updatedLeaderboard))

      // Notify parent component
      onEmployeeAdded(newEmployee)

      toast({
        title: "Success!",
        description: `${formData.name} has been added successfully`,
      })

      // Reset form and close modal
      setFormData({ name: "", department: "", username: "", password: "" })
      setOpen(false)
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to add employee",
        variant: "destructive",
      })
    }
  }

  return (
    <>
      <Button className="bg-purple-600 hover:bg-purple-700 text-white" onClick={() => setOpen(true)}>
        <UserPlus className="w-4 h-4 mr-2" />
        Add Employee
      </Button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setOpen(false)} />

          {/* Modal */}
          <div className="relative bg-gray-900 border border-gray-700 rounded-lg shadow-xl max-w-md w-full mx-4 z-50">
            {/* Header */}
            <div className="flex items-center justify-between p-6 pb-4">
              <div>
                <h2 className="text-xl font-semibold text-white mb-1">Add New Employee</h2>
                <p className="text-sm text-gray-400">
                  Create a new employee account for the cybersecurity training platform
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0 text-gray-400 hover:text-white hover:bg-gray-800"
                onClick={() => setOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="px-6 pb-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-white text-sm">
                  Full Name
                </Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={handleNameChange}
                  placeholder="John Doe"
                  className="bg-gray-800 border-gray-600 text-white placeholder:text-gray-500 focus:border-purple-500"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="department" className="text-white text-sm">
                  Department
                </Label>
                <Select
                  value={formData.department}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, department: value }))}
                >
                  <SelectTrigger className="bg-gray-800 border-gray-600 text-white focus:border-purple-500">
                    <SelectValue placeholder="Select department" className="text-gray-500" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-600">
                    <SelectItem value="IT" className="text-white hover:bg-gray-700">
                      IT
                    </SelectItem>
                    <SelectItem value="HR" className="text-white hover:bg-gray-700">
                      HR
                    </SelectItem>
                    <SelectItem value="Finance" className="text-white hover:bg-gray-700">
                      Finance
                    </SelectItem>
                    <SelectItem value="Marketing" className="text-white hover:bg-gray-700">
                      Marketing
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="username" className="text-white text-sm">
                  Username
                </Label>
                <Input
                  id="username"
                  value={formData.username}
                  onChange={(e) => setFormData((prev) => ({ ...prev, username: e.target.value }))}
                  placeholder="john.doe"
                  className="bg-gray-800 border-gray-600 text-white placeholder:text-gray-500 focus:border-purple-500"
                  required
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label htmlFor="password" className="text-white text-sm">
                    Password
                  </Label>
                  <Button
                    type="button"
                    variant="link"
                    size="sm"
                    onClick={handleGeneratePassword}
                    className="h-auto p-0 text-sm text-purple-400 hover:text-purple-300"
                  >
                    Generate
                  </Button>
                </div>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))}
                  placeholder="••••••••"
                  className="bg-gray-800 border-gray-600 text-white placeholder:text-gray-500 focus:border-purple-500"
                />
              </div>

              <div className="pt-4">
                <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2">
                  Add Employee
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
