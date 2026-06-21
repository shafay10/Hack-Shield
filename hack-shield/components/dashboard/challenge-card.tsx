"use client"

import { useState } from "react"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Lock, Zap, Award, Shield } from "lucide-react"
import { cn } from "@/lib/utils"
import { FlashcardModal } from "@/components/training/flashcard-modal"

interface Challenge {
  id: string
  title: string
  description: string
  department: string
  difficulty: string
  xp_reward: number
  time_estimate: number
  isLocked: boolean
  completion: number
  badge: string
}

interface ChallengeCardProps {
  challenge: Challenge
}

export function ChallengeCard({ challenge }: ChallengeCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const difficultyColor = {
    easy: "bg-green-500",
    medium: "bg-yellow-500",
    hard: "bg-red-500",
  }[challenge.difficulty]

  const handleStartChallenge = () => {
    if (!challenge.isLocked) {
      setIsModalOpen(true)
    }
  }

  return (
    <>
      <Card className="purple-gradient-card border-purple-500/20 overflow-hidden">
        <CardHeader className="pb-2 relative">
          <div className="absolute top-3 left-3">
            <Badge variant="outline" className="text-xs font-normal text-purple-200 border-purple-500/30">
              {challenge.department}
            </Badge>
          </div>
          <div className="absolute top-3 right-3 flex items-center gap-2">
            <div className={cn("w-3 h-3 rounded-full", difficultyColor)} />
            <span className="text-xs text-purple-200 capitalize">{challenge.difficulty}</span>
          </div>
          <div className="flex items-center justify-center h-16 mt-6 mb-2">
            {challenge.isLocked ? (
              <div className="w-16 h-16 rounded-full bg-purple-900/50 flex items-center justify-center">
                <Lock className="h-8 w-8 text-purple-300" />
              </div>
            ) : (
              <div className="w-16 h-16 rounded-full bg-purple-900/50 flex items-center justify-center">
                <Shield className="h-8 w-8 text-purple-300" />
              </div>
            )}
          </div>
          <h3 className="text-xl font-bold text-center text-white mt-2">{challenge.title}</h3>
          <p className="text-sm text-center text-purple-200 mt-1">{challenge.description}</p>
        </CardHeader>
        <CardContent className="pb-2">
          <div className="flex justify-between items-center text-sm text-purple-200 mb-2">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{challenge.time_estimate} mins</span>
            </div>
            <div className="flex items-center gap-1">
              <Zap className="h-4 w-4 text-purple-300" />
              <span>{challenge.xp_reward} XP</span>
            </div>
          </div>

          <div className="flex justify-between items-center text-sm text-purple-200">
            <span>Completion</span>
            <span>{challenge.completion}%</span>
          </div>
          <div className="w-full bg-purple-900/40 h-1.5 rounded-full mt-1">
            <div className="bg-purple-500 h-full rounded-full" style={{ width: `${challenge.completion}%` }}></div>
          </div>
        </CardContent>
        <CardFooter className="pt-2">
          <div className="w-full flex items-center justify-between">
            <div className="flex items-center gap-1 text-sm text-purple-200">
              <Award className="h-4 w-4 text-purple-300" />
              <span>{challenge.badge}</span>
            </div>
            {challenge.isLocked ? (
              <Badge variant="outline" className="text-purple-200 border-purple-500/30">
                Challenge Locked
              </Badge>
            ) : (
              <Button onClick={handleStartChallenge} className="bg-purple-500 hover:bg-purple-600 text-white" size="sm">
                Start Challenge
              </Button>
            )}
          </div>
        </CardFooter>
      </Card>

      <FlashcardModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        challengeId={challenge.id}
        title={challenge.title}
      />
    </>
  )
}
