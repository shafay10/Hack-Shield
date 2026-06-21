"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle, AlertTriangle } from "lucide-react"
import { cn } from "@/lib/utils"
import { useToast } from "@/components/ui/use-toast"

export interface SimulationScenario {
  id: string
  department: string
  level: string
  title: string
  scenario: string
  options: string[]
  correct_answer: string
  explanation?: string
  xp_reward?: number
}

interface SimulationModalProps {
  isOpen: boolean
  onClose: () => void
  scenarios: SimulationScenario[]
  onComplete?: (scenarioId: string, isCorrect: boolean) => void
}

export default function SimulationModal({ isOpen, onClose, scenarios, onComplete }: SimulationModalProps) {
  const { toast } = useToast()
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)

  // Reset state when modal opens or scenarios change
  useEffect(() => {
    if (isOpen) {
      setCurrentScenarioIndex(0)
      setSelectedAnswer(null)
      setIsAnswered(false)
      setIsCorrect(false)
      setShowExplanation(false)
    }
  }, [isOpen, scenarios])

  const currentScenario = scenarios[currentScenarioIndex]

  const handleAnswerSelect = (answer: string) => {
    if (isAnswered) return

    setSelectedAnswer(answer)
    setIsAnswered(true)

    const correct = answer === currentScenario.correct_answer
    setIsCorrect(correct)
    setShowExplanation(true)

    if (onComplete) {
      onComplete(currentScenario.id, correct)
    }

    if (correct) {
      toast({
        title: "Correct!",
        description: `You earned ${currentScenario.xp_reward || 50} XP!`,
        variant: "default",
      })
    } else {
      toast({
        title: "Incorrect",
        description: "Review the explanation and try again!",
        variant: "destructive",
      })
    }
  }

  const handleNextScenario = () => {
    if (currentScenarioIndex < scenarios.length - 1) {
      setCurrentScenarioIndex(currentScenarioIndex + 1)
      setSelectedAnswer(null)
      setIsAnswered(false)
      setIsCorrect(false)
      setShowExplanation(false)
    } else {
      // All scenarios completed
      toast({
        title: "All scenarios completed!",
        description: "You've completed all available simulation scenarios.",
        variant: "default",
      })
      onClose()
    }
  }

  if (!currentScenario) {
    return null
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-purple-900 border-purple-500/30">
        <DialogHeader>
          <DialogTitle className="text-white text-xl">Security Simulation: {currentScenario.title}</DialogTitle>
        </DialogHeader>

        <Card className="bg-purple-800/30 border-purple-500/20">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="text-white">{currentScenario.title}</CardTitle>
              <div className="flex gap-2">
                <Badge variant="outline" className="border-purple-500 text-purple-200">
                  {currentScenario.department}
                </Badge>
                <Badge variant="outline" className="border-purple-500 text-purple-200">
                  {currentScenario.level}
                </Badge>
                <Badge variant="outline" className="border-purple-500 text-purple-200">
                  {currentScenario.xp_reward || 50} XP
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-purple-900/30 p-4 rounded-lg">
              <h3 className="text-white font-medium mb-2">Scenario:</h3>
              <p className="text-purple-200">{currentScenario.scenario}</p>
            </div>

            <div className="space-y-3">
              <h3 className="text-white font-medium">What would you do?</h3>
              {currentScenario.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(option)}
                  disabled={isAnswered}
                  className={cn(
                    "w-full p-4 rounded-lg border border-purple-500/30 text-left transition-all",
                    "hover:border-purple-500 hover:bg-purple-900/30",
                    "disabled:cursor-not-allowed",
                    selectedAnswer === option && !isAnswered && "border-purple-500 bg-purple-900/30",
                    isAnswered && selectedAnswer === option && isCorrect && "border-green-500 bg-green-900/30",
                    isAnswered && selectedAnswer === option && !isCorrect && "border-red-500 bg-red-900/30",
                    isAnswered && option === currentScenario.correct_answer && "border-green-500 bg-green-900/30",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-white">{option}</span>
                    {isAnswered && option === currentScenario.correct_answer && (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    )}
                    {isAnswered && selectedAnswer === option && !isCorrect && (
                      <XCircle className="h-5 w-5 text-red-500" />
                    )}
                  </div>
                </button>
              ))}
            </div>

            {/* Explanation */}
            {showExplanation && (
              <div
                className={cn(
                  "p-4 rounded-lg",
                  isCorrect ? "bg-green-900/20 border border-green-500/30" : "bg-red-900/20 border border-red-500/30",
                )}
              >
                <div className="flex items-start gap-2">
                  {isCorrect ? (
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  ) : (
                    <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5" />
                  )}
                  <div>
                    <h4 className="font-medium text-white mb-1">{isCorrect ? "Correct!" : "Incorrect"}</h4>
                    <p className="text-sm text-purple-200">
                      {currentScenario.explanation ||
                        `The correct answer is: ${currentScenario.correct_answer}. This approach ensures proper security protocols are followed.`}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between items-center pt-4">
              <Button onClick={onClose} variant="outline" className="border-purple-500 text-purple-200">
                Close
              </Button>
              {isAnswered && (
                <Button onClick={handleNextScenario} className="bg-purple-600 hover:bg-purple-700">
                  {currentScenarioIndex < scenarios.length - 1 ? "Next Scenario" : "Finish"}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </DialogContent>
    </Dialog>
  )
}
