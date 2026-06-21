"use client"

import { useState } from "react"
import type { Challenge } from "@/types"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { CheckCircle, XCircle } from "lucide-react"

interface ChallengeModalProps {
  challenge: Challenge | null
  isOpen: boolean
  onClose: () => void
  onComplete: (challengeId: string) => void
}

// Mock questions for the challenge
const mockQuestions = [
  {
    id: "q1",
    question: "What is the most common type of phishing attack?",
    options: [
      { id: "a", text: "Email phishing" },
      { id: "b", text: "Vishing (voice phishing)" },
      { id: "c", text: "Smishing (SMS phishing)" },
      { id: "d", text: "Whaling" },
    ],
    correctAnswer: "a",
  },
  {
    id: "q2",
    question: "Which of the following is a sign of a phishing email?",
    options: [
      { id: "a", text: "Comes from a known sender with their usual email address" },
      { id: "b", text: "Contains no spelling or grammatical errors" },
      { id: "c", text: "Creates a sense of urgency or threat" },
      { id: "d", text: "Has a proper company logo and branding" },
    ],
    correctAnswer: "c",
  },
  {
    id: "q3",
    question: "What should you do if you suspect an email is a phishing attempt?",
    options: [
      { id: "a", text: "Reply asking for verification" },
      { id: "b", text: "Call the sender using the phone number in the email" },
      { id: "c", text: "Report it to IT security and delete it" },
      { id: "d", text: "Forward it to all colleagues as a warning" },
    ],
    correctAnswer: "c",
  },
]

export function ChallengeModal({ challenge, isOpen, onClose, onComplete }: ChallengeModalProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({})
  const [showResults, setShowResults] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const currentQuestion = mockQuestions[currentQuestionIndex]

  const handleAnswerSelect = (value: string) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion.id]: value,
    })
  }

  const handleNext = () => {
    if (currentQuestionIndex < mockQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else {
      setShowResults(true)
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    }
  }

  const handleSubmit = async () => {
    if (!challenge) return

    setIsSubmitting(true)

    // Calculate score
    const correctAnswers = mockQuestions.filter((q) => selectedAnswers[q.id] === q.correctAnswer).length

    const score = (correctAnswers / mockQuestions.length) * 100

    // In a real app, we would submit this score to the backend

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Complete the challenge if score is above 70%
    if (score >= 70) {
      onComplete(challenge.id)
    }

    setIsSubmitting(false)
  }

  const resetChallenge = () => {
    setCurrentQuestionIndex(0)
    setSelectedAnswers({})
    setShowResults(false)
    onClose()
  }

  if (!challenge) return null

  const correctAnswers = mockQuestions.filter((q) => selectedAnswers[q.id] === q.correctAnswer).length

  const score = (correctAnswers / mockQuestions.length) * 100
  const passed = score >= 70

  return (
    <Dialog open={isOpen} onOpenChange={resetChallenge}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>{challenge.title}</DialogTitle>
          <DialogDescription>{challenge.description}</DialogDescription>
        </DialogHeader>

        {!showResults ? (
          <div className="py-4">
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-2">
                <span>
                  Question {currentQuestionIndex + 1} of {mockQuestions.length}
                </span>
                <span>{challenge.xp_reward} XP</span>
              </div>
              <div className="w-full bg-secondary h-1.5 rounded-full">
                <div
                  className="bg-primary h-full rounded-full"
                  style={{ width: `${((currentQuestionIndex + 1) / mockQuestions.length) * 100}%` }}
                />
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-medium mb-4">{currentQuestion.question}</h3>

              <RadioGroup value={selectedAnswers[currentQuestion.id] || ""} onValueChange={handleAnswerSelect}>
                <div className="space-y-3">
                  {currentQuestion.options.map((option) => (
                    <div key={option.id} className="flex items-center space-x-2">
                      <RadioGroupItem value={option.id} id={`option-${option.id}`} />
                      <Label htmlFor={`option-${option.id}`}>{option.text}</Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={handlePrevious} disabled={currentQuestionIndex === 0}>
                Previous
              </Button>
              <Button onClick={handleNext} disabled={!selectedAnswers[currentQuestion.id]}>
                {currentQuestionIndex < mockQuestions.length - 1 ? "Next" : "Finish"}
              </Button>
            </div>
          </div>
        ) : (
          <div className="py-4">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4">
                {passed ? (
                  <CheckCircle className="h-16 w-16 text-green-500" />
                ) : (
                  <XCircle className="h-16 w-16 text-red-500" />
                )}
              </div>
              <h3 className="text-2xl font-bold mb-2">{passed ? "Challenge Completed!" : "Try Again"}</h3>
              <p className="text-muted-foreground">
                You scored {correctAnswers} out of {mockQuestions.length} ({Math.round(score)}%)
              </p>
              {passed && (
                <div className="mt-4 text-lg font-medium text-purple-500">+{challenge.xp_reward} XP Earned!</div>
              )}
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={resetChallenge}>
                Close
              </Button>
              {passed ? (
                <Button onClick={handleSubmit} disabled={isSubmitting} className="bg-purple-600 hover:bg-purple-700">
                  {isSubmitting ? "Saving..." : "Claim XP"}
                </Button>
              ) : (
                <Button onClick={() => setShowResults(false)}>Try Again</Button>
              )}
            </DialogFooter>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
