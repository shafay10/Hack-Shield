"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, XCircle, ChevronRight, Award } from "lucide-react"
import type { Question } from "@/types/dashboard"

interface FlashcardModalProps {
  isOpen: boolean
  onClose: () => void
  questions: Question[]
  department: string
}

export default function FlashcardModal({ isOpen, onClose, questions, department }: FlashcardModalProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [correctAnswers, setCorrectAnswers] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)

  const currentQuestion = questions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100

  // Handle answer selection
  const handleSelectAnswer = (answer: string) => {
    if (isAnswered) return
    setSelectedAnswer(answer)
    setIsAnswered(true)

    if (answer === currentQuestion.correctAnswer) {
      setCorrectAnswers((prev) => prev + 1)
    }
  }

  // Move to next question
  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
      setSelectedAnswer(null)
      setIsAnswered(false)
    } else {
      setIsCompleted(true)
    }
  }

  // Reset the quiz
  const handleReset = () => {
    setCurrentQuestionIndex(0)
    setSelectedAnswer(null)
    setIsAnswered(false)
    setCorrectAnswers(0)
    setIsCompleted(false)
  }

  // Close the modal and reset
  const handleClose = () => {
    onClose()
    setTimeout(handleReset, 300) // Reset after animation completes
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        {!isCompleted ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-center">{department} Security Challenge</DialogTitle>
              <div className="mt-2">
                <div className="flex justify-between text-xs">
                  <span>
                    Question {currentQuestionIndex + 1} of {questions.length}
                  </span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-1" />
              </div>
            </DialogHeader>

            <div className="mt-4">
              <h3 className="text-lg font-medium">{currentQuestion?.question}</h3>

              <div className="mt-4 space-y-2">
                {currentQuestion?.options.map((option) => (
                  <Button
                    key={option}
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left",
                      selectedAnswer === option &&
                        (option === currentQuestion.correctAnswer
                          ? "border-green-500 bg-green-500/10"
                          : "border-red-500 bg-red-500/10"),
                      isAnswered && option === currentQuestion.correctAnswer && "border-green-500 bg-green-500/10",
                    )}
                    onClick={() => handleSelectAnswer(option)}
                    disabled={isAnswered}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span>{option}</span>
                      {isAnswered && option === currentQuestion.correctAnswer && (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      )}
                      {isAnswered && selectedAnswer === option && option !== currentQuestion.correctAnswer && (
                        <XCircle className="h-5 w-5 text-red-500" />
                      )}
                    </div>
                  </Button>
                ))}
              </div>

              {isAnswered && (
                <div className="mt-4 rounded-lg bg-background/10 p-3 text-sm">
                  <p className="font-medium">
                    {selectedAnswer === currentQuestion.correctAnswer ? "Correct! 🎉" : "Incorrect"}
                  </p>
                  <p className="mt-1">{currentQuestion.explanation}</p>
                </div>
              )}

              <div className="mt-6 flex justify-end">
                <Button onClick={handleNextQuestion} disabled={!isAnswered} className="gap-1">
                  {currentQuestionIndex < questions.length - 1 ? "Next" : "Finish"}
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center py-6 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/20">
              <Award className="h-10 w-10 text-primary" />
            </div>
            <h2 className="mt-4 text-2xl font-bold">Challenge Complete!</h2>
            <p className="mt-2 text-muted-foreground">
              You got {correctAnswers} out of {questions.length} questions correct.
            </p>
            <div className="mt-4 text-2xl font-bold">{Math.round((correctAnswers / questions.length) * 100)}%</div>
            <Progress value={(correctAnswers / questions.length) * 100} className="mt-2 h-2 w-full" />
            <p className="mt-4 text-sm">
              {correctAnswers === questions.length
                ? "Perfect score! You've earned 50 XP!"
                : correctAnswers >= questions.length / 2
                  ? "Good job! You've earned 30 XP!"
                  : "Keep practicing! You've earned 10 XP."}
            </p>
            <div className="mt-6 flex gap-2">
              <Button variant="outline" onClick={handleReset}>
                Try Again
              </Button>
              <Button onClick={handleClose}>Close</Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

// Helper function
function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}
