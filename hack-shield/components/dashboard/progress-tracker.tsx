"use client"

import { useUserProgress, BADGES } from "@/contexts/user-progress-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Award, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ProgressTracker() {
  const { correctAnswers, level, xp, badges, resetProgress } = useUserProgress()

  // Find the next badge to earn
  const nextBadge = badges.find((badge) => !badge.earned) || badges[badges.length - 1]

  // Calculate progress to next badge
  const progressToNextBadge = nextBadge.earned
    ? 100
    : Math.min(100, (correctAnswers / nextBadge.requiredQuestions) * 100)

  return (
    <div className="space-y-6">
      <Card className="purple-gradient-card border-purple-500/20">
        <CardHeader>
          <CardTitle className="text-white">Your Security Progress</CardTitle>
          <CardDescription className="text-purple-200">Track your cybersecurity training journey</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-purple-900/30 p-4 rounded-lg text-center">
              <p className="text-sm text-purple-200">Level</p>
              <p className="text-2xl font-bold text-white">{level}</p>
            </div>
            <div className="bg-purple-900/30 p-4 rounded-lg text-center">
              <p className="text-sm text-purple-200">XP</p>
              <p className="text-2xl font-bold text-white">{xp}</p>
            </div>
            <div className="bg-purple-900/30 p-4 rounded-lg text-center">
              <p className="text-sm text-purple-200">Correct Answers</p>
              <p className="text-2xl font-bold text-white">{correctAnswers}</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-purple-200">
                {nextBadge.earned ? "All badges earned!" : `Progress to ${nextBadge.name}`}
              </span>
              <span className="text-purple-200">
                {nextBadge.earned ? "Complete!" : `${correctAnswers}/${nextBadge.requiredQuestions} questions`}
              </span>
            </div>
            <Progress value={progressToNextBadge} className="h-2 bg-purple-900/50" />
            <p className="text-xs text-purple-300">
              {nextBadge.earned
                ? "You've earned all available badges! Keep practicing to maintain your skills."
                : `${nextBadge.requiredQuestions - correctAnswers} more correct answers until you earn the ${
                    nextBadge.name
                  } badge`}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="purple-gradient-card border-purple-500/20">
        <CardHeader>
          <CardTitle className="text-white">Your Badges</CardTitle>
          <CardDescription className="text-purple-200">Badges earned through security training</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {BADGES.map((badge) => {
              const earnedBadge = badges.find((b) => b.id === badge.id)
              const isEarned = earnedBadge?.earned || false

              return (
                <div
                  key={badge.id}
                  className={`p-4 rounded-lg border ${
                    isEarned ? "border-green-500/30 bg-green-900/10" : "border-gray-500/30 bg-gray-900/10"
                  }`}
                >
                  <div className="flex items-center justify-center mb-2">
                    {isEarned ? (
                      <div className="w-12 h-12 rounded-full bg-green-900/20 flex items-center justify-center">
                        <Award className="h-6 w-6 text-green-400" />
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-gray-900/20 flex items-center justify-center">
                        <Lock className="h-5 w-5 text-gray-400" />
                      </div>
                    )}
                  </div>
                  <h3 className={`text-center font-medium ${isEarned ? "text-green-400" : "text-gray-400"}`}>
                    {badge.name}
                  </h3>
                  <p className={`text-xs text-center mt-1 ${isEarned ? "text-green-300" : "text-gray-400"}`}>
                    {badge.description}
                  </p>
                  {isEarned && earnedBadge?.earnedAt && (
                    <p className="text-xs text-center mt-2 text-green-300">
                      Earned: {new Date(earnedBadge.earnedAt).toLocaleDateString()}
                    </p>
                  )}
                </div>
              )
            })}
          </div>

          <div className="mt-6 text-center">
            <Button
              variant="outline"
              size="sm"
              className="text-purple-200 border-purple-500/30 hover:bg-purple-900/20"
              onClick={resetProgress}
            >
              Reset Progress (Testing Only)
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
