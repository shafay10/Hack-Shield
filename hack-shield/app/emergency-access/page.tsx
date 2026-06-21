"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, User } from "lucide-react"

export default function EmergencyAccessPage() {
  const [loading, setLoading] = useState(false)

  const handleEmergencyAccess = (employeeName: string) => {
    setLoading(true)

    // Create emergency user data
    let userData

    if (employeeName === "dua") {
      userData = {
        id: "emp-1",
        name: "Dua Anjum",
        username: "dua.anjum",
        email: "dua.anjum@example.com",
        department: "IT",
        level: 2,
        xp: 450,
        avatar: "D",
        isAdmin: false,
        isAuthenticated: true,
        joinDate: "2023-01-15T00:00:00.000Z",
      }
    } else if (employeeName === "muhammad") {
      userData = {
        id: "emp-2",
        name: "Muhammad Shafay",
        username: "muhammad.shafay",
        email: "muhammad.shafay@example.com",
        department: "Finance",
        level: 3,
        xp: 780,
        avatar: "M",
        isAdmin: false,
        isAuthenticated: true,
        joinDate: "2023-02-10T00:00:00.000Z",
      }
    } else {
      userData = {
        id: "emp-3",
        name: "Tehreem Abid",
        username: "tehreem.abid",
        email: "tehreem.abid@example.com",
        department: "Marketing",
        level: 2,
        xp: 520,
        avatar: "T",
        isAdmin: false,
        isAuthenticated: true,
        joinDate: "2023-03-05T00:00:00.000Z",
      }
    }

    // Clear any existing data
    localStorage.clear()

    // Set user data
    localStorage.setItem("hackshield_user", JSON.stringify(userData))
    localStorage.setItem("completed_questions", "5")
    localStorage.setItem("emergency_access", "true")

    // Redirect to static dashboard
    window.location.href = "/static-dashboard"
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-purple-800 to-purple-900 p-4">
      <Card className="w-full max-w-md bg-purple-800/30 border-purple-500/20 backdrop-blur-sm">
        <CardHeader className="space-y-1 items-center text-center">
          <div className="w-16 h-16 bg-purple-700 rounded-full flex items-center justify-center mb-4">
            <Shield className="h-8 w-8 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold text-white">Emergency Access</CardTitle>
          <p className="text-purple-200">Use this page to bypass the normal login flow</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-4 text-white text-sm">
            <p>This page is for emergency access when the normal login flow is not working.</p>
          </div>

          <div className="space-y-2">
            <Button
              onClick={() => handleEmergencyAccess("dua")}
              className="w-full bg-purple-600 hover:bg-purple-700 flex items-center gap-2"
              disabled={loading}
            >
              <User className="h-4 w-4" />
              Access as Dua Anjum
            </Button>

            <Button
              onClick={() => handleEmergencyAccess("muhammad")}
              className="w-full bg-purple-600 hover:bg-purple-700 flex items-center gap-2"
              disabled={loading}
            >
              <User className="h-4 w-4" />
              Access as Muhammad Shafay
            </Button>

            <Button
              onClick={() => handleEmergencyAccess("tehreem")}
              className="w-full bg-purple-600 hover:bg-purple-700 flex items-center gap-2"
              disabled={loading}
            >
              <User className="h-4 w-4" />
              Access as Tehreem Abid
            </Button>
          </div>

          {loading && (
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
