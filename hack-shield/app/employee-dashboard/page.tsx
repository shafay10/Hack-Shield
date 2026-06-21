"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Home, Target, Trophy, User, Bell, Users, Shield, BarChart3, Crosshair, Star, LogOut } from "lucide-react"
import { cn } from "@/lib/utils"
import ChallengesTab from "@/components/dashboard/challenges-tab"
import AchievementsTab from "@/components/dashboard/achievements-tab"
import ProfileTab from "@/components/dashboard/profile-tab"
import { getCurrentUser, logout, isAuthenticated, updateUser } from "@/lib/simple-auth"

export default function EmployeeDashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("dashboard")
  const [completedQuestions, setCompletedQuestions] = useState(0)
  const [userProgress, setUserProgress] = useState<any>(null)
  const [redirecting, setRedirecting] = useState(false)

  useEffect(() => {
    // Check authentication and load user data
    const loadUserData = () => {
      console.log("[EmployeeDashboard] Loading user data")

      try {
        // Check if user is authenticated
        if (!isAuthenticated()) {
          console.log("[EmployeeDashboard] User not authenticated, redirecting to login")
          setRedirecting(true)
          window.location.href = "/employee-login"
          return
        }

        // Get current user
        const userData = getCurrentUser()
        if (!userData) {
          console.log("[EmployeeDashboard] No user data found, redirecting to login")
          setRedirecting(true)
          window.location.href = "/employee-login"
          return
        }

        console.log(`[EmployeeDashboard] User data loaded: ${userData.name}`)

        // Set user data
        setUser(userData)
        setUserProgress({
          xp: userData.xp || 0,
          level: userData.level || 1,
          correct_answers: 0,
        })

        // Get completed questions
        const completed = Number.parseInt(localStorage.getItem("completed_questions") || "0")
        setCompletedQuestions(completed)

        setLoading(false)
      } catch (error) {
        console.error("[EmployeeDashboard] Error loading user data:", error)
        setRedirecting(true)
        window.location.href = "/employee-login"
      }
    }

    loadUserData()
  }, [])

  const handleQuestionCompleted = () => {
    const newCompleted = completedQuestions + 1
    setCompletedQuestions(newCompleted)
    localStorage.setItem("completed_questions", newCompleted.toString())

    // Update user progress
    const newXp = (userProgress?.xp || 0) + 10
    const newLevel = Math.floor(newXp / 100) + 1

    setUserProgress((prev: any) => ({
      ...prev,
      xp: newXp,
      correct_answers: newCompleted,
      level: newLevel,
    }))

    // Update user data
    if (user) {
      updateUser({ xp: newXp, level: newLevel })
      setUser({ ...user, xp: newXp, level: newLevel })
    }
  }

  const handleSignOut = () => {
    console.log("[EmployeeDashboard] Sign out initiated")
    setRedirecting(true)

    // Log out user
    logout()

    // Redirect to home page
    console.log("[EmployeeDashboard] Redirecting to home page")
    window.location.href = "/"
  }

  if (redirecting) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-purple-900">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
          <div className="text-white">Redirecting...</div>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-purple-900">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
          <div className="text-white">Loading your dashboard...</div>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-purple-900">
        <div className="flex flex-col items-center space-y-4">
          <div className="text-white text-xl">No user data found. Please log in again.</div>
          <Button
            onClick={() => {
              window.location.href = "/employee-login"
            }}
            className="bg-purple-600 hover:bg-purple-700"
          >
            Go to Login
          </Button>
        </div>
      </div>
    )
  }

  const departmentData = [
    {
      name: "HR",
      icon: <Users className="h-8 w-8 text-pink-400" />,
      xpEarned: Math.floor(completedQuestions * 2.5),
      completed: Math.floor(completedQuestions * 0.2),
      total: 10,
      progress: Math.min(100, Math.floor(completedQuestions * 2)),
      bgColor: "from-pink-900/20 to-purple-900/40",
    },
    {
      name: "IT",
      icon: <Shield className="h-8 w-8 text-blue-400" />,
      xpEarned: Math.floor(completedQuestions * 3),
      completed: Math.floor(completedQuestions * 0.3),
      total: 10,
      progress: Math.min(100, Math.floor(completedQuestions * 3)),
      bgColor: "from-blue-900/20 to-purple-900/40",
    },
    {
      name: "Finance",
      icon: <BarChart3 className="h-8 w-8 text-green-400" />,
      xpEarned: Math.floor(completedQuestions * 2),
      completed: Math.floor(completedQuestions * 0.15),
      total: 10,
      progress: Math.min(100, Math.floor(completedQuestions * 1.5)),
      bgColor: "from-green-900/20 to-purple-900/40",
    },
    {
      name: "Marketing",
      icon: <Crosshair className="h-8 w-8 text-yellow-400" />,
      xpEarned: Math.floor(completedQuestions * 2.2),
      completed: Math.floor(completedQuestions * 0.25),
      total: 10,
      progress: Math.min(100, Math.floor(completedQuestions * 2.5)),
      bgColor: "from-yellow-900/20 to-purple-900/40",
    },
  ]

  // Filter to only include departments that match the user's department
  const filteredDepartmentData = departmentData.filter(
    (dept) => dept.name === user.department || user.department === "All",
  )

  const leaderboardData = [
    {
      rank: 1,
      name: "Muhammad Shafay",
      avatar: "M",
      department: "Finance",
      level: 3,
      xp: 780,
      isCurrentUser: user.name === "Muhammad Shafay",
    },
    {
      rank: 2,
      name: "Tehreem Abid",
      avatar: "T",
      department: "Marketing",
      level: 2,
      xp: 520,
      isCurrentUser: user.name === "Tehreem Abid",
    },
    {
      rank: 3,
      name: "Dua Anjum",
      avatar: "D",
      department: "IT",
      level: 2,
      xp: 450,
      isCurrentUser: user.name === "Dua Anjum",
    },
  ].sort((a, b) => b.xp - a.xp)

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "challenges", label: "Challenges", icon: Target },
    { id: "achievements", label: "Achievements", icon: Trophy },
    { id: "profile", label: "Profile", icon: User },
  ]

  const renderContent = () => {
    switch (activeTab) {
      case "challenges":
        return <ChallengesTab user={user} completedQuestions={[]} onQuestionCompleted={handleQuestionCompleted} />
      case "achievements":
        return <AchievementsTab user={user} userProgress={userProgress} completedQuestions={completedQuestions} />
      case "profile":
        return <ProfileTab user={user} userProgress={userProgress} />
      default:
        return (
          <>
            {/* Header */}
            <div className="flex justify-between items-start mb-8">
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">Welcome, {user.name}</h1>
                <p className="text-purple-200">Your cybersecurity training dashboard</p>
              </div>
              <div className="flex items-center gap-2 bg-purple-800/50 rounded-lg px-4 py-2">
                <Star className="h-5 w-5 text-yellow-400" />
                <span className="text-white font-medium">Level {userProgress?.level || 1}</span>
                <span className="text-purple-200">{userProgress?.xp || 0} XP</span>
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
              {filteredDepartmentData.map((dept) => (
                <Card key={dept.name} className={cn("bg-gradient-to-br border-purple-500/20", dept.bgColor)}>
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-white text-lg">{dept.name}</CardTitle>
                      {dept.icon}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-purple-200">XP Earned</span>
                        <span className="text-white font-medium">{dept.xpEarned}</span>
                      </div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-purple-200">
                          {dept.completed}/{dept.total} Completed
                        </span>
                        <span className="text-white font-medium">{dept.progress}%</span>
                      </div>
                      <Progress value={dept.progress} className="h-2 bg-purple-900/50" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Leaderboard */}
            <Card className="bg-purple-800/30 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white text-xl">Leaderboard</CardTitle>
                <p className="text-purple-200">Top security champions</p>
              </CardHeader>
              <CardContent className="space-y-3">
                {leaderboardData.map((leaderUser, index) => (
                  <div
                    key={leaderUser.rank}
                    className={cn(
                      "flex items-center gap-4 p-4 rounded-lg",
                      leaderUser.isCurrentUser ? "bg-yellow-500/20 border border-yellow-500/30" : "bg-purple-700/30",
                    )}
                  >
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-600 text-white font-bold">
                      {index + 1}
                    </div>
                    <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center">
                      <span className="text-white font-bold text-sm">{leaderUser.avatar}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-medium">{leaderUser.name}</p>
                      <p className="text-purple-200 text-sm">{leaderUser.department}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-medium">Level {leaderUser.level}</p>
                      <p className="text-purple-200 text-sm">{leaderUser.xp} XP</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </>
        )
    }
  }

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
              <span className="text-white font-bold text-sm">{user.avatar || user.name?.charAt(0) || "U"}</span>
            </div>
            <div>
              <p className="text-white font-medium text-sm">{user.name}</p>
              <p className="text-purple-200 text-xs">{user.department}</p>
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
      <div className="flex-1 p-8 overflow-auto">{renderContent()}</div>
    </div>
  )
}
