import type { User, EmployeeProgress, UserBadge, Mission, Department } from "@/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Flame, Award, Target, Zap } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface ProgressSidebarProps {
  user: User
  progress: EmployeeProgress
  userBadges: UserBadge[]
  missions: Mission[]
}

export function ProgressSidebar({ user, progress, userBadges, missions }: ProgressSidebarProps) {
  // Calculate level progress
  const currentLevelXp = progress.level * 100
  const nextLevelXp = (progress.level + 1) * 100
  const levelProgress = ((progress.xp - currentLevelXp) / (nextLevelXp - currentLevelXp)) * 100

  // Department colors
  const departmentColors: Record<Department, string> = {
    HR: "bg-pink-500",
    IT: "bg-blue-500",
    Finance: "bg-green-500",
    Marketing: "bg-yellow-500",
  }

  // Department max XP (for progress bars)
  const departmentMaxXp = 500

  return (
    <div className="w-80 flex-shrink-0 space-y-6">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Your Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="bg-purple-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
                {progress.level}
              </div>
              <span className="font-medium">Level {progress.level}</span>
            </div>
            <div className="text-sm text-muted-foreground">
              <Zap className="h-4 w-4 inline mr-1 text-purple-500" />
              {progress.xp} XP
            </div>
          </div>

          <Progress value={levelProgress} className="h-2 mb-4" />

          <div className="flex items-center gap-2 mb-6">
            <Flame className="h-5 w-5 text-orange-500" />
            <span className="font-medium">{progress.daily_streak} Day Streak</span>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-medium mb-2">Department XP</h4>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span>HR</span>
                <span>
                  {progress.hr_xp} / {departmentMaxXp}
                </span>
              </div>
              <Progress
                value={(progress.hr_xp / departmentMaxXp) * 100}
                className="h-1.5 bg-gray-200"
                indicatorClassName="bg-pink-500"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span>IT</span>
                <span>
                  {progress.it_xp} / {departmentMaxXp}
                </span>
              </div>
              <Progress
                value={(progress.it_xp / departmentMaxXp) * 100}
                className="h-1.5 bg-gray-200"
                indicatorClassName="bg-blue-500"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span>Finance</span>
                <span>
                  {progress.finance_xp} / {departmentMaxXp}
                </span>
              </div>
              <Progress
                value={(progress.finance_xp / departmentMaxXp) * 100}
                className="h-1.5 bg-gray-200"
                indicatorClassName="bg-green-500"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span>Marketing</span>
                <span>
                  {progress.marketing_xp} / {departmentMaxXp}
                </span>
              </div>
              <Progress
                value={(progress.marketing_xp / departmentMaxXp) * 100}
                className="h-1.5 bg-gray-200"
                indicatorClassName="bg-yellow-500"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex items-center">
            <Award className="h-5 w-5 mr-2 text-purple-500" />
            Badges
          </CardTitle>
        </CardHeader>
        <CardContent>
          {userBadges.length === 0 ? (
            <p className="text-sm text-muted-foreground">Complete challenges to earn badges!</p>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              <TooltipProvider>
                {userBadges.map((userBadge) => (
                  <Tooltip key={userBadge.id}>
                    <TooltipTrigger asChild>
                      <div className="w-full aspect-square bg-purple-900/30 rounded-lg flex items-center justify-center cursor-pointer hover:bg-purple-900/50 transition-colors">
                        <span className="text-xl">{userBadge.badge?.icon}</span>
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <div className="text-sm">
                        <p className="font-medium">{userBadge.badge?.title}</p>
                        <p className="text-xs text-muted-foreground">{userBadge.badge?.description}</p>
                      </div>
                    </TooltipContent>
                  </Tooltip>
                ))}
              </TooltipProvider>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex items-center">
            <Target className="h-5 w-5 mr-2 text-purple-500" />
            Missions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {missions.map((mission) => (
            <div key={mission.id} className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">{mission.title}</span>
                <Badge variant="outline" className="text-xs">
                  {mission.progress}/{mission.total}
                </Badge>
              </div>
              <Progress value={(mission.progress / mission.total) * 100} className="h-1.5" />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{mission.description}</span>
                <span>+{mission.xp_reward} XP</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
