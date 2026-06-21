export type Department = "HR" | "IT" | "Finance" | "Marketing"
export type Difficulty = "easy" | "medium" | "hard"

export interface FlashcardQuestion {
  id: string
  department: Department
  question: string
  options: string[]
  correct_answer: string
  explanation?: string
  xp_reward: number
  difficulty: Difficulty
  time_estimate: number // in minutes
}

export interface FlashcardProgress {
  currentQuestionIndex: number
  totalQuestions: number
  correctAnswers: number
  xpEarned: number
  isCompleted: boolean
}

export interface FlashcardSetProps {
  title: string
  description: string
  questions: FlashcardQuestion[]
  department: Department
  difficulty: Difficulty
  xp_reward: number
  time_estimate: number
  isLocked?: boolean
  prerequisites?: string[]
  onComplete?: (progress: FlashcardProgress) => void
  onXpEarned?: (xp: number) => void
}
