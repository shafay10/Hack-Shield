"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Trophy, Shield, Users, BarChart, Target, Bell } from "lucide-react"
import { cn } from "@/lib/utils"

interface DashboardTabProps {
  user: any
  progress?: any
  badges?: any[]
  completedQuestions?: any[]
  departmentXp?: Record<string, number>
  userProgress?: any
}

export default function DashboardTab({
  user,
  progress,
  badges = [],
  completedQuestions = [],
  departmentXp = {},
  userProgress,
}: DashboardTabProps) {
  const [securityTips] = useState([
    "Always use strong, unique passwords for each account.",
    "Enable two-factor authentication whenever possible.",
    "Be cautious of suspicious email attachments.",
    "Keep your software and systems updated.",
    "Use a VPN when connecting to public Wi-Fi.",
  ])

  const [currentTipIndex, setCurrentTipIndex] = useState(0)

  // Safe department progress with fallback data
  const departmentProgress = [
    {
      department: "HR",
      xp: departmentXp["HR"] || 60,
      progress: 20,
      completedQuestions: 2,
      totalQuestions: 10,
    },
    {
      department: "IT",
      xp: departmentXp["IT"] || 120,
      progress: 30,
      completedQuestions: 3,
      totalQuestions: 10,
    },
    {
      department: "Finance",
      xp: departmentXp["Finance"] || 40,
      progress: 10,
      completedQuestions: 1,
      totalQuestions: 10,
    },
    {
      department: "Marketing",
      xp: departmentXp["Marketing"] || 80,
      progress: 20,
      completedQuestions: 2,
      totalQuestions: 10,
    },
  ]

  // Get top performers for leaderboard (mock data for now)
  const leaderboardUsers = [
    { id: "1", name: "Jane Smith", avatar: "JS", department: "IT", level: 5, xp: 520 },
    { id: "2", name: "John Doe", avatar: "JD", department: "HR", level: 4, xp: 410 },
    { id: "3", name: "Alice Johnson", avatar: "AJ", department: "Finance", level: 3, xp: 320 },
    { id: "4", name: "Bob Williams", avatar: "BW", department: "Marketing", level: 3, xp: 290 },
    {
      id: "5",
      name: user?.name || "Current User",
      avatar: user?.avatar || user?.name?.charAt(0) || "U",
      department: user?.department || "Unknown",
      level: userProgress?.level || progress?.level || 1,
      xp: userProgress?.xp || progress?.xp || 0,
    },
  ].sort((a, b) => b.xp - a.xp)

  // Rotate security tips every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTipIndex((prev) => (prev + 1) % securityTips.length)
    }, 30000)

    return () => clearInterval(interval)
  }, [securityTips.length])

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Welcome, {user?.name || "User"}</h1>
          <p className="text-purple-200">Your cybersecurity training dashboard</p>
        </div>
        <div className="flex items-center gap-2 bg-purple-900/30 rounded-lg p-2">
          <div className="flex items-center gap-1">
            <Trophy className="h-5 w-5 text-yellow-400" />
            <span className="text-white font-medium">Level {userProgress?.level || progress?.level || 1}</span>
          </div>
          <div className="h-4 w-px bg-purple-500/50" />
          <div className="flex items-center gap-1">
            <span className="text-white font-medium">{userProgress?.xp || progress?.xp || 0} XP</span>
          </div>
        </div>
      </div>

      {/* Security Tip Card */}
      <Card className="border-l-4 border-l-yellow-500 purple-gradient-card">
        <CardContent className="flex items-start gap-3 p-4">
          <Bell className="mt-0.5 h-5 w-5 text-yellow-500" />
          <div>
            <h3 className="font-semibold text-white">Security Tip</h3>
            <p className="text-sm text-gray-300">{securityTips[currentTipIndex]}</p>
          </div>
        </CardContent>
      </Card>

      {/* Department Progress Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {departmentProgress.map((dept) => {
          const deptIcon = () => {
            switch (dept.department) {
              case "HR":
                return <Users className="h-8 w-8 text-pink-400" />
              case "IT":
                return <Shield className="h-8 w-8 text-purple-400" />
              case "Finance":
                return <BarChart className="h-8 w-8 text-green-400" />
              case "Marketing":
                return <Target className="h-8 w-8 text-yellow-400" />
              default:
                return <Shield className="h-8 w-8 text-purple-400" />
            }
          }

          const getBgColor = () => {
            switch (dept.department) {
              case "HR":
                return "from-pink-900/20 to-purple-900/40"
              case "IT":
                return "from-purple-900/20 to-purple-900/40"
              case "Finance":
                return "from-green-900/20 to-purple-900/40"
              case "Marketing":
                return "from-yellow-900/20 to-purple-900/40"
              default:
                return "from-purple-900/20 to-purple-900/40"
            }
          }

          return (
            <Card
              key={dept.department}
              className={cn("purple-gradient-card border-purple-500/20 bg-gradient-to-br", getBgColor())}
            >
              <CardHeader className="pb-2">
                <CardTitle className="text-lg text-white flex justify-between items-center">
                  <span>{dept.department}</span>
                  {deptIcon()}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-purple-200">XP Earned</span>
                    <span className="text-purple-200">{dept.xp}</span>
                  </div>
                  <Progress value={dept.progress} className="h-2 bg-purple-900/40" />
                  <div className="flex justify-between text-xs">
                    <span className="text-purple-200">{dept.completedQuestions} Questions Completed</span>
                    <span className="text-purple-200">{Math.round(dept.progress)}%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Leaderboard */}
      <Card className="purple-gradient-card border-purple-500/20">
        <CardHeader>
          <CardTitle className="text-white">Leaderboard</CardTitle>
          <CardDescription className="text-purple-200">Top security champions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {leaderboardUsers.map((user, index) => (
              <div
                key={user.id}
                className={`flex items-center gap-3 p-3 rounded-lg ${
                  index === 0
                    ? "bg-yellow-500/20 border border-yellow-500/30"
                    : "bg-purple-900/30 border border-purple-500/30"
                }`}
              >
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-700 text-white font-bold">
                  {index + 1}
                </div>
                <div className="flex items-center gap-2 flex-1">
                  <div className="h-8 w-8 rounded-full bg-purple-600 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">{user.avatar}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{user.name}</p>
                    <p className="text-xs text-purple-200">{user.department}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-white">Level {user.level}</p>
                  <p className="text-xs text-purple-200">{user.xp} XP</p>
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full border-purple-500 text-white hover:bg-purple-800">
              View Full Leaderboard
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
