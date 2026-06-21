"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { useUserProgress } from "@/contexts/user-progress-context"
import { LockIcon } from "lucide-react"

export function BadgesShowcase() {
  const { badges, correctAnswers, level, xp } = useUserProgress()

  // Calculate progress to next badge
  const earnedBadges = badges.filter((badge) => badge.earned).length
  const nextBadgeIndex = earnedBadges < badges.length ? earnedBadges : badges.length - 1
  const nextBadge = badges[nextBadgeIndex]

  // Calculate progress percentage
  const prevThreshold = nextBadgeIndex > 0 ? badges[nextBadgeIndex - 1].requiredQuestions : 0
  const progressToNextBadge = nextBadge
    ? Math.min(100, ((correctAnswers - prevThreshold) / (nextBadge.requiredQuestions - prevThreshold)) * 100)
    : 100

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-xl">Security Training Badges</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-6">
          {/* User stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-purple-100 dark:bg-purple-900/30 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold">{level}</div>
              <div className="text-sm text-gray-500">Level</div>
            </div>
            <div className="bg-purple-100 dark:bg-purple-900/30 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold">{xp}</div>
              <div className="text-sm text-gray-500">XP</div>
            </div>
            <div className="bg-purple-100 dark:bg-purple-900/30 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold">{correctAnswers}</div>
              <div className="text-sm text-gray-500">Correct Answers</div>
            </div>
          </div>

          {/* Progress to next badge */}
          {nextBadge && !nextBadge.earned && (
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm">Progress to {nextBadge.name}</span>
                <span className="text-sm">
                  {correctAnswers}/{nextBadge.requiredQuestions} questions
                </span>
              </div>
              <Progress value={progressToNextBadge} className="h-2" />
            </div>
          )}

          {/* Badges grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {badges.map((badge) => (
              <div
                key={badge.id}
                className={`flex flex-col items-center justify-center p-4 rounded-lg text-center ${
                  badge.earned ? "bg-purple-100 dark:bg-purple-900/30" : "bg-gray-100 dark:bg-gray-800/50"
                }`}
              >
                <div className="relative">
                  <div className="text-3xl mb-2">{badge.name.split(" ").pop()}</div>
                  {!badge.earned && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-full">
                      <LockIcon className="w-5 h-5 text-white" />
                    </div>
                  )}
                </div>
                <div className="text-sm font-medium">{badge.name.split(" ").slice(0, -1).join(" ")}</div>
                <div className="text-xs text-gray-500 mt-1">
                  {badge.earned
                    ? `Earned ${badge.earnedAt ? new Date(badge.earnedAt).toLocaleDateString() : ""}`
                    : `${badge.requiredQuestions} questions`}
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
