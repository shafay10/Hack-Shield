"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Flashcard } from "@/components/training/flashcard"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Trophy, XCircle, Zap } from "lucide-react"
import { cn } from "@/lib/utils"
import type { FlashcardQuestion } from "@/types/flashcard"

// Mock questions for the flashcard modal
const mockQuestions: Record<string, FlashcardQuestion[]> = {
  "patch-management": [
    {
      id: "pm-1",
      department: "IT",
      question: "What is the primary purpose of patch management?",
      options: [
        "To increase system performance",
        "To fix security vulnerabilities",
        "To add new features to software",
        "To reduce storage space usage",
      ],
      correct_answer: "To fix security vulnerabilities",
      explanation:
        "Patch management primarily aims to fix security vulnerabilities in software to prevent exploitation by attackers.",
      xp_reward: 50,
      difficulty: "medium",
      time_estimate: 2,
    },
    {
      id: "pm-2",
      department: "IT",
      question: "Which of the following is a best practice for patch management?",
      options: [
        "Install patches immediately without testing",
        "Test patches in a production environment first",
        "Test patches in a staging environment before deployment",
        "Only patch systems when they show signs of compromise",
      ],
      correct_answer: "Test patches in a staging environment before deployment",
      explanation:
        "Testing patches in a staging environment that mimics production allows you to identify potential issues before affecting critical systems.",
      xp_reward: 50,
      difficulty: "medium",
      time_estimate: 2,
    },
    {
      id: "pm-3",
      department: "IT",
      question: "How often should critical security patches be applied?",
      options: [
        "Once a year during scheduled maintenance",
        "Within 24-48 hours after proper testing",
        "Only when convenient for users",
        "After waiting several months to ensure stability",
      ],
      correct_answer: "Within 24-48 hours after proper testing",
      explanation:
        "Critical security patches should be applied promptly after testing to minimize the window of vulnerability.",
      xp_reward: 50,
      difficulty: "medium",
      time_estimate: 2,
    },
  ],
}

interface FlashcardModalProps {
  isOpen: boolean
  onClose: () => void
  challengeId: string
  title: string
}

export function FlashcardModal({ isOpen, onClose, challengeId, title }: FlashcardModalProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [correctAnswers, setCorrectAnswers] = useState(0)
  const [xpEarned, setXpEarned] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)
  const [questions, setQuestions] = useState<FlashcardQuestion[]>([])

  useEffect(() => {
    if (isOpen) {
      // Reset state when modal opens
      setCurrentQuestionIndex(0)
      setCorrectAnswers(0)
      setXpEarned(0)
      setIsCompleted(false)

      // Get questions for this challenge
      setQuestions(mockQuestions[challengeId] || [])
    }
  }, [isOpen, challengeId])

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setCorrectAnswers(correctAnswers + 1)
      const questionXp = questions[currentQuestionIndex]?.xp_reward || 0
      setXpEarned(xpEarned + questionXp)
    }
  }

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else {
      setIsCompleted(true)
    }
  }

  const handleClose = () => {
    onClose()
  }

  const progress = ((currentQuestionIndex + (isCompleted ? 1 : 0)) / (questions.length || 1)) * 100
  const score = questions.length > 0 ? Math.round((correctAnswers / questions.length) * 100) : 0
  const passed = score >= 70

  if (!isOpen || questions.length === 0) return null

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[600px] bg-background border-purple-200 dark:border-purple-900/50 text-foreground">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Complete this challenge to earn XP and improve your security skills
          </DialogDescription>
        </DialogHeader>

        {!isCompleted ? (
          <div className="py-4">
            <div className="space-y-1 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  Question {currentQuestionIndex + 1} of {questions.length}
                </span>
                <span className="text-muted-foreground">{xpEarned} XP earned</span>
              </div>
              <Progress value={progress} className="h-2 bg-purple-900/40" />
            </div>

            <Flashcard
              question={questions[currentQuestionIndex]}
              onAnswer={handleAnswer}
              onNext={handleNext}
              isLast={currentQuestionIndex === questions.length - 1}
            />
          </div>
        ) : (
          <div className="py-4">
            <div className="flex flex-col items-center justify-center py-6">
              <div
                className={cn(
                  "w-20 h-20 rounded-full flex items-center justify-center mb-4",
                  passed ? "bg-green-900/30" : "bg-red-900/30",
                )}
              >
                {passed ? (
                  <Trophy className="h-10 w-10 text-yellow-500" />
                ) : (
                  <XCircle className="h-10 w-10 text-red-500" />
                )}
              </div>

              <h3 className="text-2xl font-bold text-center mb-1">{passed ? "Challenge Complete!" : "Try Again"}</h3>

              <p className="text-muted-foreground text-center mb-6">
                You scored {correctAnswers} out of {questions.length} ({score}%)
              </p>

              <div className="w-full space-y-4 mb-6">
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Score</span>
                    <span className="text-muted-foreground">{score}%</span>
                  </div>
                  <Progress
                    value={score}
                    className="h-2 bg-purple-900/40"
                    indicatorClassName={cn(passed ? "bg-green-500" : "bg-red-500")}
                  />
                </div>

                {passed && (
                  <div className="flex items-center justify-center gap-2 text-lg font-medium text-purple-600 dark:text-purple-400">
                    <Zap className="h-5 w-5" />
                    <span>+{xpEarned} XP Earned!</span>
                  </div>
                )}
              </div>

              <div className="flex gap-3 w-full">
                <Button
                  onClick={() => {
                    setCurrentQuestionIndex(0)
                    setCorrectAnswers(0)
                    setXpEarned(0)
                    setIsCompleted(false)
                  }}
                  variant="outline"
                  className="flex-1 border-purple-500 text-purple-100"
                >
                  Try Again
                </Button>
                <Button onClick={handleClose} className="flex-1 bg-purple-600 hover:bg-purple-700 text-foreground">
                  Finish
                </Button>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
