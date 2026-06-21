"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Shield, Crown } from "lucide-react"

interface AchievementsTabProps {
  user: any
  userProgress: any
  completedQuestions: number
}

export default function AchievementsTab({ user, userProgress, completedQuestions }: AchievementsTabProps) {
  const badges = [
    {
      name: "Bronze Analyst",
      icon: <Shield className="h-12 w-12 text-amber-600" />,
      requirement: 10,
      color: "text-amber-600",
      bgColor: "bg-amber-900/20",
      description: "Complete 10 security challenges",
    },
    {
      name: "Silver Specialist",
      icon: <Shield className="h-12 w-12 text-gray-400" />,
      requirement: 20,
      color: "text-gray-400",
      bgColor: "bg-gray-900/20",
      description: "Complete 20 security challenges",
    },
    {
      name: "Gold Guardian",
      icon: <Shield className="h-12 w-12 text-yellow-500" />,
      requirement: 30,
      color: "text-yellow-500",
      bgColor: "bg-yellow-900/20",
      description: "Complete 30 security challenges",
    },
    {
      name: "Platinum Sentinel",
      icon: <Shield className="h-12 w-12 text-blue-400" />,
      requirement: 40,
      color: "text-blue-400",
      bgColor: "bg-blue-900/20",
      description: "Complete 40 security challenges",
    },
    {
      name: "Cyber Master",
      icon: <Crown className="h-12 w-12 text-purple-400" />,
      requirement: 50,
      color: "text-purple-400",
      bgColor: "bg-purple-900/20",
      description: "Complete 50 security challenges",
    },
  ]

  const achievements = [
    {
      name: "First Steps",
      description: "Complete your first security challenge",
      progress: Math.min(completedQuestions, 1),
      total: 1,
      completed: completedQuestions >= 1,
    },
    {
      name: "Security Novice",
      description: "Complete 5 security challenges",
      progress: Math.min(completedQuestions, 5),
      total: 5,
      completed: completedQuestions >= 5,
    },
    {
      name: "Knowledge Seeker",
      description: "Complete 15 security challenges",
      progress: Math.min(completedQuestions, 15),
      total: 15,
      completed: completedQuestions >= 15,
    },
    {
      name: "Security Expert",
      description: "Complete 25 security challenges",
      progress: Math.min(completedQuestions, 25),
      total: 25,
      completed: completedQuestions >= 25,
    },
  ]

  const nextBadge = badges.find((badge) => completedQuestions < badge.requirement)
  const progressToNext = nextBadge ? completedQuestions : badges[badges.length - 1].requirement

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Achievements</h1>
      </div>

      {/* Security Training Badges Section */}
      <Card className="bg-black/40 border-purple-500/20">
        <CardHeader>
          <CardTitle className="text-white text-xl">Security Training Badges</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-4">
            <Card className="bg-purple-800/30 border-purple-500/20">
              <CardContent className="p-6 text-center">
                <div className="text-4xl font-bold text-white mb-2">{userProgress?.level || 1}</div>
                <div className="text-purple-200">Level</div>
              </CardContent>
            </Card>
            <Card className="bg-purple-800/30 border-purple-500/20">
              <CardContent className="p-6 text-center">
                <div className="text-4xl font-bold text-white mb-2">{userProgress?.xp || 0}</div>
                <div className="text-purple-200">XP</div>
              </CardContent>
            </Card>
            <Card className="bg-purple-800/30 border-purple-500/20">
              <CardContent className="p-6 text-center">
                <div className="text-4xl font-bold text-white mb-2">{completedQuestions}</div>
                <div className="text-purple-200">Correct Answers</div>
              </CardContent>
            </Card>
          </div>

          {/* Progress to Next Badge */}
          {nextBadge && (
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-white">Progress to {nextBadge.name} 🛡️</span>
                <span className="text-purple-200">
                  {completedQuestions}/{nextBadge.requirement} questions
                </span>
              </div>
              <Progress value={(completedQuestions / nextBadge.requirement) * 100} className="h-3 bg-purple-900/50" />
            </div>
          )}

          {/* Badge Cards */}
          <div className="grid grid-cols-5 gap-4">
            {badges.map((badge, index) => {
              const isEarned = completedQuestions >= badge.requirement
              return (
                <Card
                  key={badge.name}
                  className={`${badge.bgColor} border-purple-500/20 ${isEarned ? "ring-2 ring-purple-500" : "opacity-60"}`}
                >
                  <CardContent className="p-6 text-center space-y-3">
                    <div className="flex justify-center">{badge.icon}</div>
                    <div>
                      <div className={`font-semibold ${isEarned ? "text-white" : "text-gray-400"}`}>{badge.name}</div>
                      <div className="text-sm text-purple-200">{badge.requirement} questions</div>
                      {isEarned && <div className="text-xs text-green-400 mt-1">✓ Earned</div>}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Your Achievements Section */}
      <Card className="bg-black/40 border-purple-500/20">
        <CardHeader>
          <CardTitle className="text-white text-xl">Your Achievements</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-6">
            {achievements.map((achievement) => (
              <Card key={achievement.name} className="bg-purple-800/20 border-purple-500/20">
                <CardContent className="p-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-white font-semibold text-lg">{achievement.name}</h3>
                      <p className="text-purple-200 text-sm">{achievement.description}</p>
                    </div>
                    <Badge
                      variant={achievement.completed ? "default" : "secondary"}
                      className={achievement.completed ? "bg-purple-600 text-white" : "bg-gray-600 text-gray-200"}
                    >
                      {achievement.completed ? "Completed" : "In Progress"}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-purple-200">Progress</span>
                      <span className="text-white">
                        {achievement.progress}/{achievement.total}
                      </span>
                    </div>
                    <Progress
                      value={(achievement.progress / achievement.total) * 100}
                      className="h-2 bg-purple-900/50"
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
