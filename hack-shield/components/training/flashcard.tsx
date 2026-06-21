"use client"

import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { Check, X, ChevronRight, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import confetti from "canvas-confetti"
import type { FlashcardQuestion } from "@/types/flashcard"

interface FlashcardProps {
  question: FlashcardQuestion
  onAnswer: (isCorrect: boolean) => void
  onNext: () => void
  isLast: boolean
}

export function Flashcard({ question, onAnswer, onNext, isLast }: FlashcardProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const handleOptionSelect = (option: string) => {
    if (!isSubmitted) {
      setSelectedOption(option)
    }
  }

  const handleSubmit = () => {
    if (!selectedOption || isSubmitted) return

    const correct = selectedOption === question.correct_answer
    setIsCorrect(correct)
    setIsSubmitted(true)
    onAnswer(correct)

    if (correct) {
      // Trigger confetti effect on correct answer
      if (cardRef.current) {
        const rect = cardRef.current.getBoundingClientRect()
        const x = rect.left + rect.width / 2
        const y = rect.top + rect.height / 2

        confetti({
          particleCount: 100,
          spread: 70,
          origin: { x: x / window.innerWidth, y: y / window.innerHeight },
          colors: ["#8b5cf6", "#7c3aed", "#6d28d9", "#5b21b6"],
        })
      }
    }

    // Show explanation after submission
    setShowExplanation(true)
  }

  const difficultyColor = {
    easy: "bg-green-500",
    medium: "bg-yellow-500",
    hard: "bg-red-500",
  }[question.difficulty]

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="w-full"
    >
      <Card className="border-purple-700/30 bg-purple-900/20 backdrop-blur-sm shadow-lg">
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center">
            <Badge variant="outline" className="text-xs font-normal">
              {question.department}
            </Badge>
            <div className="flex items-center gap-2">
              <div className={cn("w-3 h-3 rounded-full", difficultyColor)} />
              <span className="text-xs text-muted-foreground capitalize">{question.difficulty}</span>
            </div>
          </div>
          <CardTitle className="text-xl mt-2 text-white">{question.question}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleOptionSelect(option)}
                disabled={isSubmitted}
                className={cn(
                  "p-4 rounded-lg border border-purple-700/30 text-left transition-all",
                  "hover:border-purple-500 hover:bg-purple-900/30",
                  "disabled:cursor-not-allowed",
                  selectedOption === option && !isSubmitted && "border-purple-500 bg-purple-900/30",
                  isSubmitted && selectedOption === option && isCorrect && "border-green-500 bg-green-900/30",
                  isSubmitted && selectedOption === option && !isCorrect && "border-red-500 bg-red-900/30",
                  isSubmitted && option === question.correct_answer && "border-green-500 bg-green-900/30",
                )}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>
                  {isSubmitted && option === question.correct_answer && <Check className="h-5 w-5 text-green-500" />}
                  {isSubmitted && selectedOption === option && !isCorrect && <X className="h-5 w-5 text-red-500" />}
                </div>
              </button>
            ))}
          </div>

          {showExplanation && question.explanation && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-4 p-4 rounded-lg bg-purple-900/30 border border-purple-700/50"
            >
              <h4 className="font-medium mb-1 text-white">Explanation:</h4>
              <p className="text-sm text-purple-100/80">{question.explanation}</p>
            </motion.div>
          )}
        </CardContent>
        <CardFooter className="flex justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Zap className="h-4 w-4 text-purple-400" />
            <span>{question.xp_reward} XP</span>
          </div>
          {!isSubmitted ? (
            <Button
              onClick={handleSubmit}
              disabled={!selectedOption}
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              Submit Answer
            </Button>
          ) : (
            <Button onClick={onNext} className="bg-purple-600 hover:bg-purple-700 text-white">
              {isLast ? "Complete" : "Next Question"}
              <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  )
}
