"use client"

import { useState } from "react"
import type { Challenge, EmployeeProgress } from "@/types"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Lock, Star, Zap } from "lucide-react"
import { cn } from "@/lib/utils"

interface FlashcardProps {
  challenge: Challenge
  progress: EmployeeProgress
  onStartChallenge: (challengeId: string) => void
}

export function Flashcard({ challenge, progress, onStartChallenge }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  const isCompleted = progress.completed_challenges.includes(challenge.id)
  const isLocked =
    challenge.prerequisites?.some((prereqId) => !progress.completed_challenges.includes(prereqId)) ?? false

  const difficultyColor = {
    easy: "bg-green-500",
    medium: "bg-yellow-500",
    hard: "bg-red-500",
  }[challenge.difficulty]

  return (
    <Card
      className={cn(
        "w-full h-[280px] transition-all duration-500 transform perspective-1000 cursor-pointer",
        isFlipped ? "rotate-y-180" : "",
        isCompleted ? "border-green-500 border-2" : "",
        isLocked ? "opacity-70" : "",
      )}
      onClick={() => !isLocked && setIsFlipped(!isFlipped)}
    >
      <div
        className={cn(
          "absolute inset-0 backface-hidden transition-all duration-500",
          isFlipped ? "opacity-0" : "opacity-100",
        )}
      >
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center">
            <Badge variant="outline" className="text-xs font-normal">
              {challenge.department}
            </Badge>
            <div className={cn("w-3 h-3 rounded-full", difficultyColor)} />
          </div>
          <CardTitle className="text-lg mt-2">{challenge.title}</CardTitle>
          <CardDescription className="line-clamp-2">{challenge.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{challenge.time_estimate} min</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
            <Zap className="h-4 w-4 text-purple-500" />
            <span>{challenge.xp_reward} XP</span>
          </div>
        </CardContent>
        <CardFooter>
          {isLocked ? (
            <Button disabled className="w-full" variant="outline">
              <Lock className="h-4 w-4 mr-2" />
              Locked
            </Button>
          ) : isCompleted ? (
            <Button className="w-full bg-green-600 hover:bg-green-700">
              <Star className="h-4 w-4 mr-2" />
              Completed
            </Button>
          ) : (
            <Button
              className="w-full bg-purple-600 hover:bg-purple-700"
              onClick={(e) => {
                e.stopPropagation()
                onStartChallenge(challenge.id)
              }}
            >
              Start Challenge
            </Button>
          )}
        </CardFooter>
      </div>

      <div
        className={cn(
          "absolute inset-0 backface-hidden rotate-y-180 transition-all duration-500 p-6",
          isFlipped ? "opacity-100" : "opacity-0",
        )}
      >
        <div className="h-full flex flex-col">
          <h3 className="text-lg font-semibold mb-2">{challenge.title}</h3>
          <p className="text-sm text-muted-foreground flex-grow">{challenge.description}</p>
          <div className="mt-4">
            <Button
              className="w-full bg-purple-600 hover:bg-purple-700"
              onClick={(e) => {
                e.stopPropagation()
                onStartChallenge(challenge.id)
              }}
              disabled={isLocked}
            >
              {isLocked ? "Locked" : "Start Challenge"}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}
