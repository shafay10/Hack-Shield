import type { Badge, UserProgress } from "@/types/dashboard"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Trophy, Zap, Award } from "lucide-react"

interface GamificationPanelProps {
  userProgress: UserProgress
  badges: Badge[]
}

export function GamificationPanel({ userProgress, badges }: GamificationPanelProps) {
  // Calculate level progress
  const currentLevelXP = (userProgress.level - 1) * 100
  const nextLevelXP = userProgress.level * 100
  const levelProgress = ((userProgress.totalXP - currentLevelXP) / 100) * 100

  // Department colors
  const departmentColors = {
    HR: "bg-pink-500",
    IT: "bg-purple-500",
    Finance: "bg-green-500",
    Marketing: "bg-yellow-500",
  }

  return (
    <div className="w-full lg:w-80 space-y-6">
      <Card className="purple-gradient-card border-purple-500/20">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg text-white flex items-center gap-2">
            <Trophy className="h-5 w-5 text-purple-300" />
            Your Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="bg-purple-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
                {userProgress.level}
              </div>
              <span className="font-medium text-white">Level {userProgress.level}</span>
            </div>
            <div className="text-sm text-purple-200">
              <Zap className="h-4 w-4 inline mr-1 text-purple-300" />
              {userProgress.totalXP} XP
            </div>
          </div>

          <Progress value={levelProgress} className="h-2 mb-4 bg-purple-900/40" />

          <div className="space-y-3">
            <h4 className="text-sm font-medium mb-2 text-white">Department XP</h4>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-purple-200">HR</span>
                <span className="text-purple-200">{userProgress.departmentXP.HR} XP</span>
              </div>
              <Progress
                value={(userProgress.departmentXP.HR / 600) * 100}
                className="h-1.5 bg-purple-900/40"
                indicatorClassName="bg-pink-500"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-purple-200">IT</span>
                <span className="text-purple-200">{userProgress.departmentXP.IT} XP</span>
              </div>
              <Progress
                value={(userProgress.departmentXP.IT / 600) * 100}
                className="h-1.5 bg-purple-900/40"
                indicatorClassName="bg-purple-500"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-purple-200">Finance</span>
                <span className="text-purple-200">{userProgress.departmentXP.Finance} XP</span>
              </div>
              <Progress
                value={(userProgress.departmentXP.Finance / 600) * 100}
                className="h-1.5 bg-purple-900/40"
                indicatorClassName="bg-green-500"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-purple-200">Marketing</span>
                <span className="text-purple-200">{userProgress.departmentXP.Marketing} XP</span>
              </div>
              <Progress
                value={(userProgress.departmentXP.Marketing / 600) * 100}
                className="h-1.5 bg-purple-900/40"
                indicatorClassName="bg-yellow-500"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="purple-gradient-card border-purple-500/20">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg text-white flex items-center gap-2">
            <Award className="h-5 w-5 text-purple-300" />
            Badges
          </CardTitle>
        </CardHeader>
        <CardContent>
          {badges.length === 0 ? (
            <p className="text-sm text-purple-200">Complete challenges to earn badges!</p>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              {badges.map((badge) => (
                <div
                  key={badge.id}
                  className="flex flex-col items-center justify-center p-2 rounded-lg bg-purple-900/30 hover:bg-purple-800/50 transition-colors cursor-pointer"
                  title={`${badge.name}: ${badge.description}`}
                >
                  <span className="text-2xl mb-1">{badge.icon}</span>
                  <span className="text-xs text-purple-200 text-center line-clamp-1">{badge.name}</span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
