export type Department = "HR" | "IT" | "Finance" | "Marketing"

export interface Question {
  id: string
  department: Department
  question: string
  options: string[]
  correctAnswer: string
  explanation: string
  difficulty: "easy" | "medium" | "hard"
  xpReward: number
}

export interface Badge {
  id: string
  name: string
  description: string
  icon: string
  unlocked: boolean
}

export interface UserProgress {
  level: number
  totalXP: number
  departmentXP: Record<Department, number>
}

export interface User {
  id: string
  name: string
  department: string
  position?: string
  level: number
  xp: number
  streakDays: number
  totalChallengesCompleted: number
}
