"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, XCircle, AlertTriangle, Award, Target } from "lucide-react"
import { cn } from "@/lib/utils"
import { useToast } from "@/components/ui/use-toast"
import SimulationModal from "./simulation-modal"
import { SimulationService, type SimulationScenario } from "@/lib/simulation-service"
import { allQuestions } from "@/data/questions"

type Department = "HR" | "IT" | "Finance" | "Marketing"

interface Question {
  id: string
  department: Department
  question: string
  options: string[]
  correctAnswer: string
  explanation: string
  difficulty: "easy" | "medium" | "hard"
  xpReward: number
}

interface ChallengesTabProps {
  user: any
  completedQuestions: any[]
  onQuestionCompleted: () => void
}

export default function ChallengesTab({ user, completedQuestions, onQuestionCompleted }: ChallengesTabProps) {
  const { toast } = useToast()
  const [selectedDepartment, setSelectedDepartment] = useState<Department>("IT")
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)
  const [showXpNotification, setShowXpNotification] = useState(false)
  const [earnedXp, setEarnedXp] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSimulationModal, setShowSimulationModal] = useState(false)
  const [simulationScenarios, setSimulationScenarios] = useState<SimulationScenario[]>([])

  // Get completed question IDs from localStorage
  const getCompletedQuestionIds = () => {
    const completed = localStorage.getItem("completed_question_ids")
    return completed ? JSON.parse(completed) : []
  }

  const [completedQuestionIds, setCompletedQuestionIds] = useState<string[]>(getCompletedQuestionIds())

  // Filter questions by department
  const departmentQuestions = allQuestions.filter((q) => q.department === selectedDepartment)
  const currentQuestion = departmentQuestions[currentQuestionIndex]

  // Handle department change
  const handleDepartmentChange = (department: Department) => {
    setSelectedDepartment(department)
    setCurrentQuestionIndex(0)
    resetQuestionState()
  }

  const resetQuestionState = () => {
    setSelectedAnswer(null)
    setIsAnswered(false)
    setIsCorrect(false)
    setShowExplanation(false)
    setShowXpNotification(false)
  }

  // Check if current question is already completed
  useEffect(() => {
    if (currentQuestion && completedQuestionIds.includes(currentQuestion.id)) {
      setIsAnswered(true)
      setShowExplanation(true)
      setIsCorrect(true)
      setSelectedAnswer(currentQuestion.correctAnswer)
    } else {
      resetQuestionState()
    }
  }, [currentQuestion, completedQuestionIds])

  // Handle answer selection
  const handleAnswerSelect = async (answer: string) => {
    if (isAnswered || isSubmitting) return

    setSelectedAnswer(answer)
    setIsAnswered(true)

    const correct = answer === currentQuestion.correctAnswer
    setIsCorrect(correct)
    setShowExplanation(true)

    if (correct && !completedQuestionIds.includes(currentQuestion.id)) {
      setIsSubmitting(true)

      try {
        // Add to completed questions
        const newCompletedIds = [...completedQuestionIds, currentQuestion.id]
        setCompletedQuestionIds(newCompletedIds)
        localStorage.setItem("completed_question_ids", JSON.stringify(newCompletedIds))

        // Set earned XP for notification
        const xpEarned = currentQuestion.xpReward
        setEarnedXp(xpEarned)
        setShowXpNotification(true)

        // Notify parent component
        onQuestionCompleted()

        toast({
          title: "Correct Answer!",
          description: `You earned ${xpEarned} XP!`,
          variant: "default",
        })

        // Check for badge milestones
        const totalCompleted = newCompletedIds.length
        if (totalCompleted === 10) {
          toast({
            title: "Badge Earned!",
            description: "You've earned the Bronze Analyst badge!",
            variant: "default",
          })
        } else if (totalCompleted === 20) {
          toast({
            title: "Badge Earned!",
            description: "You've earned the Silver Specialist badge!",
            variant: "default",
          })
        }
      } catch (error) {
        console.error("Error completing question:", error)
        toast({
          title: "Error",
          description: "Failed to record your progress",
          variant: "destructive",
        })
      } finally {
        setIsSubmitting(false)
      }

      // Hide XP notification after 3 seconds
      setTimeout(() => {
        setShowXpNotification(false)
      }, 3000)
    } else if (!correct) {
      toast({
        title: "Incorrect Answer",
        description: "Review the explanation and try again!",
        variant: "destructive",
      })
    }
  }

  // Handle next question
  const handleNextQuestion = () => {
    if (currentQuestionIndex < departmentQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
    } else {
      setCurrentQuestionIndex(0)
    }
    resetQuestionState()
  }

  useEffect(() => {
    const scenarios = SimulationService.getAllScenarios()
    setSimulationScenarios(scenarios)
  }, [])

  const handleSimulationComplete = (scenarioId: string, isCorrect: boolean) => {
    if (isCorrect) {
      // You could track completed simulations here
      // and update user progress
      onQuestionCompleted()
    }
  }

  if (!currentQuestion) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Security Challenges</h1>
          <p className="text-purple-200">Test your knowledge and earn XP by completing security challenges</p>
        </div>
        <Card className="bg-purple-800/30 border-purple-500/20">
          <CardContent className="p-8 text-center">
            <p className="text-white">No questions available for this department.</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6 relative">
      {/* Floating Simulation Button */}
      <Button
        onClick={() => setShowSimulationModal(true)}
        className="fixed top-4 right-4 z-50 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 rounded-full px-6 py-3"
      >
        <Target className="h-5 w-5 mr-2" />
        Simulation Scenarios
      </Button>

      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Security Challenges</h1>
        <p className="text-purple-200">Test your knowledge and earn XP by completing security challenges</p>
      </div>

      {/* Department Tabs */}
      <Tabs value={selectedDepartment} onValueChange={(value) => handleDepartmentChange(value as Department)}>
        <TabsList className="grid grid-cols-4 mb-6 bg-purple-900/30">
          <TabsTrigger
            value="HR"
            className="data-[state=active]:bg-pink-600 data-[state=active]:text-white text-purple-200"
          >
            HR
          </TabsTrigger>
          <TabsTrigger
            value="IT"
            className="data-[state=active]:bg-purple-600 data-[state=active]:text-white text-purple-200"
          >
            IT
          </TabsTrigger>
          <TabsTrigger
            value="Finance"
            className="data-[state=active]:bg-green-600 data-[state=active]:text-white text-purple-200"
          >
            Finance
          </TabsTrigger>
          <TabsTrigger
            value="Marketing"
            className="data-[state=active]:bg-yellow-600 data-[state=active]:text-white text-purple-200"
          >
            Marketing
          </TabsTrigger>
        </TabsList>

        {/* Question Card */}
        <Card className="purple-gradient-card border-purple-500/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg text-white flex justify-between items-center">
              <span>
                Question {currentQuestionIndex + 1} of {departmentQuestions.length}
              </span>
              <span className="text-sm bg-purple-900/50 px-3 py-1 rounded-full">
                {currentQuestion.difficulty} • {currentQuestion.xpReward} XP
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <h3 className="text-xl font-medium text-white">{currentQuestion.question}</h3>

            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(option)}
                  disabled={isAnswered || isSubmitting}
                  className={cn(
                    "w-full p-4 rounded-lg border border-purple-500/30 text-left transition-all",
                    "hover:border-purple-500 hover:bg-purple-900/30",
                    "disabled:cursor-not-allowed",
                    selectedAnswer === option && !isAnswered && "border-purple-500 bg-purple-900/30",
                    isAnswered && selectedAnswer === option && isCorrect && "border-green-500 bg-green-900/30",
                    isAnswered && selectedAnswer === option && !isCorrect && "border-red-500 bg-red-900/30",
                    isAnswered && option === currentQuestion.correctAnswer && "border-green-500 bg-green-900/30",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-white">{option}</span>
                    {isAnswered && option === currentQuestion.correctAnswer && (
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
                    <p className="text-sm text-purple-200">{currentQuestion.explanation}</p>
                  </div>
                </div>
              </div>
            )}

            {/* XP Notification */}
            {showXpNotification && isCorrect && (
              <div className="bg-purple-800/50 border border-purple-500/50 p-3 rounded-lg animate-pulse">
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-yellow-400" />
                  <p className="text-yellow-300 font-medium">+{earnedXp} XP earned!</p>
                </div>
              </div>
            )}

            <div className="flex justify-end items-center">
              {isAnswered && (
                <Button
                  onClick={handleNextQuestion}
                  className="bg-purple-600 hover:bg-purple-700 text-white"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Processing..." : "Next Question"}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </Tabs>

      {showSimulationModal && (
        <SimulationModal
          isOpen={showSimulationModal}
          onClose={() => setShowSimulationModal(false)}
          scenarios={simulationScenarios}
          onComplete={handleSimulationComplete}
        />
      )}
    </div>
  )
}
