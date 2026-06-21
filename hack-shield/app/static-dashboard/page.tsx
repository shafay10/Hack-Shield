"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Home, Target, Trophy, User, Bell, Shield, Star, LogOut } from "lucide-react"
import { cn } from "@/lib/utils"

export default function StaticDashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("dashboard")

  useEffect(() => {
    // Simple load user data without redirects
    try {
      const userJson = localStorage.getItem("hackshield_user")
      if (userJson) {
        setUser(JSON.parse(userJson))
      } else {
        // Create default user if none exists
        const defaultUser = {
          name: "Default User",
          department: "IT",
          level: 1,
          xp: 0,
          avatar: "D",
        }
        setUser(defaultUser)
      }
    } catch (error) {
      console.error("Error loading user:", error)
      // Use default user on error
      setUser({
        name: "Default User",
        department: "IT",
        level: 1,
        xp: 0,
        avatar: "D",
      })
    } finally {
      setLoading(false)
    }
  }, [])

  const handleSignOut = () => {
    // Clear localStorage
    localStorage.clear()

    // Redirect to home
    window.location.href = "/"
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-purple-900">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
          <div className="text-white">Loading dashboard...</div>
        </div>
      </div>
    )
  }

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "challenges", label: "Challenges", icon: Target },
    { id: "achievements", label: "Achievements", icon: Trophy },
    { id: "profile", label: "Profile", icon: User },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-purple-900 flex">
      {/* Sidebar */}
      <div className="w-64 bg-purple-900/50 backdrop-blur-sm border-r border-purple-500/20 flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-purple-500/20">
          <h1 className="text-xl font-bold text-white">Hack Shield</h1>
          <p className="text-sm text-purple-200">Security Training Platform</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors",
                activeTab === item.id
                  ? "bg-purple-600 text-white"
                  : "text-purple-200 hover:bg-purple-800/50 hover:text-white",
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </button>
          ))}
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-purple-500/20">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">{user?.avatar || user?.name?.charAt(0) || "U"}</span>
            </div>
            <div>
              <p className="text-white font-medium text-sm">{user?.name || "User"}</p>
              <p className="text-purple-200 text-xs">{user?.department || "Department"}</p>
            </div>
          </div>
          <Button
            onClick={handleSignOut}
            variant="outline"
            size="sm"
            className="w-full border-purple-500 text-purple-200 hover:bg-purple-800"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-auto">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Welcome, {user?.name || "User"}</h1>
            <p className="text-purple-200">Your cybersecurity training dashboard</p>
            <div className="mt-4 bg-yellow-500/20 border border-yellow-500/30 rounded-lg p-4 text-white">
              <p>This is a static dashboard for emergency access. Some features may be limited.</p>
              <p className="mt-2 text-sm">You are logged in as: {user?.name || "Unknown User"}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-purple-800/50 rounded-lg px-4 py-2">
            <Star className="h-5 w-5 text-yellow-400" />
            <span className="text-white font-medium">Level {user?.level || 1}</span>
            <span className="text-purple-200">{user?.xp || 0} XP</span>
          </div>
        </div>

        {/* Security Tip */}
        <div className="bg-purple-800/30 border-l-4 border-yellow-500 rounded-lg p-4 mb-8">
          <div className="flex items-start gap-3">
            <Bell className="h-5 w-5 text-yellow-500 mt-0.5" />
            <div>
              <h3 className="text-white font-semibold mb-1">Security Tip</h3>
              <p className="text-purple-200 text-sm">Always use strong, unique passwords for each account.</p>
            </div>
          </div>
        </div>

        {/* Department Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {["HR", "IT", "Finance", "Marketing"].map((dept, index) => (
            <Card key={dept} className="bg-gradient-to-br from-purple-900/20 to-purple-900/40 border-purple-500/20">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-white text-lg">{dept}</CardTitle>
                  <Shield className="h-8 w-8 text-blue-400" />
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-purple-200">XP Earned</span>
                    <span className="text-white font-medium">{(index + 1) * 50}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-purple-200">{index + 1}/10 Completed</span>
                    <span className="text-white font-medium">{(index + 1) * 10}%</span>
                  </div>
                  <Progress value={(index + 1) * 10} className="h-2 bg-purple-900/50" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
