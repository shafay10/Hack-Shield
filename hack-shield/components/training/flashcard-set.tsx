"use client"

import { useState } from "react"
import { AnimatePresence } from "framer-motion"
import { Clock, Zap, Lock, Shield, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Flashcard } from "./flashcard"
import { cn } from "@/lib/utils"
import type { FlashcardSetProps, FlashcardProgress } from "@/types/flashcard"

export function FlashcardSet({
  title,
  description,
  questions,
  department,
  difficulty,
  xp_reward,
  time_estimate,
  isLocked = false,
  onComplete,
  onXpEarned,
}: FlashcardSetProps) {
  const [isStarted, setIsStarted] = useState(false)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [correctAnswers, setCorrectAnswers] = useState(0)
  const [xpEarned, setXpEarned] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)
  const [showSummary, setShowSummary] = useState(false)

  const currentQuestion = questions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + (isCompleted ? 1 : 0)) / questions.length) * 100

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setCorrectAnswers(correctAnswers + 1)
      const questionXp = currentQuestion.xp_reward
      setXpEarned(xpEarned + questionXp)
      onXpEarned?.(questionXp)
    }
  }

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else {
      setIsCompleted(true)
      setShowSummary(true)

      const finalProgress: FlashcardProgress = {
        currentQuestionIndex: questions.length,
        totalQuestions: questions.length,
        correctAnswers,
        xpEarned,
        isCompleted: true,
      }

      onComplete?.(finalProgress)
    }
  }

  const handleStartChallenge = () => {
    setIsStarted(true)
  }

  const handleRestartChallenge = () => {
    setCurrentQuestionIndex(0)
    setCorrectAnswers(0)
    setXpEarned(0)
    setIsCompleted(false)
    setShowSummary(false)
    setIsStarted(true)
  }

  const difficultyColor = {
    easy: "bg-green-500",
    medium: "bg-yellow-500",
    hard: "bg-red-500",
  }[difficulty]

  if (isLocked) {
    return (
      <Card className="border-purple-700/30 bg-purple-900/20 backdrop-blur-sm shadow-lg w-full">
        <CardHeader>
          <div className="flex justify-between items-center">
            <Badge variant="outline" className="text-xs font-normal">
              {department}
            </Badge>
            <div className="flex items-center gap-2">
              <div className={cn("w-3 h-3 rounded-full", difficultyColor)} />
              <span className="text-xs text-muted-foreground capitalize">{difficulty}</span>
            </div>
          </div>
          <CardTitle className="text-xl mt-2 text-white">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center py-10">
          <div className="w-16 h-16 rounded-full bg-purple-900/50 flex items-center justify-center mb-4">
            <Lock className="h-8 w-8 text-purple-400" />
          </div>
          <h3 className="text-xl font-bold text-center mb-2">Challenge Locked</h3>
          <p className="text-sm text-muted-foreground text-center max-w-xs">
            Complete the prerequisite challenges to unlock this training.
          </p>
        </CardContent>
        <CardFooter className="flex justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{time_estimate} min</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Zap className="h-4 w-4 text-purple-400" />
            <span>{xp_reward} XP</span>
          </div>
        </CardFooter>
      </Card>
    )
  }

  if (!isStarted) {
    return (
      <Card className="border-purple-700/30 bg-purple-900/20 backdrop-blur-sm shadow-lg w-full">
        <CardHeader>
          <div className="flex justify-between items-center">
            <Badge variant="outline" className="text-xs font-normal">
              {department}
            </Badge>
            <div className="flex items-center gap-2">
              <div className={cn("w-3 h-3 rounded-full", difficultyColor)} />
              <span className="text-xs text-muted-foreground capitalize">{difficulty}</span>
            </div>
          </div>
          <CardTitle className="text-xl mt-2 text-white">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3 text-sm">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">{time_estimate} min</span>
            </div>
            <div className="flex items-center gap-1">
              <Shield className="h-4 w-4 text-purple-400" />
              <span className="text-muted-foreground">{questions.length} questions</span>
            </div>
            <div className="flex items-center gap-1">
              <Zap className="h-4 w-4 text-purple-400" />
              <span className="text-muted-foreground">{xp_reward} XP</span>
            </div>
          </div>

          <div className="h-[1px] bg-purple-700/30 w-full my-4"></div>

          <div className="text-sm text-muted-foreground">
            <p>Complete this challenge to earn XP and improve your cybersecurity skills.</p>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleStartChallenge} className="w-full bg-purple-600 hover:bg-purple-700 text-white">
            Start Challenge
          </Button>
        </CardFooter>
      </Card>
    )
  }

  if (showSummary) {
    const score = Math.round((correctAnswers / questions.length) * 100)
    const passed = score >= 70

    return (
      <Card className="border-purple-700/30 bg-purple-900/20 backdrop-blur-sm shadow-lg w-full">
        <CardHeader>
          <div className="flex justify-between items-center">
            <Badge variant="outline" className="text-xs font-normal">
              {department}
            </Badge>
            <Badge variant={passed ? "success" : "destructive"} className="text-xs">
              {passed ? "PASSED" : "FAILED"}
            </Badge>
          </div>
          <CardTitle className="text-xl mt-2 text-white">{title} - Results</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center py-6">
          <div
            className={cn(
              "w-20 h-20 rounded-full flex items-center justify-center mb-4",
              passed ? "bg-green-900/30" : "bg-red-900/30",
            )}
          >
            {passed ? <Trophy className="h-10 w-10 text-yellow-500" /> : <Shield className="h-10 w-10 text-red-500" />}
          </div>

          <h3 className="text-2xl font-bold text-center mb-1">{passed ? "Challenge Complete!" : "Try Again"}</h3>

          <p className="text-muted-foreground text-center mb-6">
            You scored {correctAnswers} out of {questions.length} ({score}%)
          </p>

          <div className="w-full space-y-4 mb-6">
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span>Score</span>
                <span>{score}%</span>
              </div>
              <Progress value={score} className="h-2" indicatorClassName={cn(passed ? "bg-green-500" : "bg-red-500")} />
            </div>

            {passed && (
              <div className="flex items-center justify-center gap-2 text-lg font-medium text-purple-400">
                <Zap className="h-5 w-5" />
                <span>+{xpEarned} XP Earned!</span>
              </div>
            )}
          </div>
        </CardContent>
        <CardFooter className="flex gap-3">
          <Button onClick={handleRestartChallenge} variant="outline" className="flex-1">
            Try Again
          </Button>
          <Button onClick={() => setIsStarted(false)} className="flex-1 bg-purple-600 hover:bg-purple-700 text-white">
            Finish
          </Button>
        </CardFooter>
      </Card>
    )
  }

  return (
    <div className="w-full space-y-4">
      <div className="space-y-1">
        <div className="flex justify-between text-sm">
          <span>
            Question {currentQuestionIndex + 1} of {questions.length}
          </span>
          <span>{xpEarned} XP earned</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <AnimatePresence mode="wait">
        <Flashcard
          key={currentQuestionIndex}
          question={currentQuestion}
          onAnswer={handleAnswer}
          onNext={handleNext}
          isLast={currentQuestionIndex === questions.length - 1}
        />
      </AnimatePresence>
    </div>
  )
}
