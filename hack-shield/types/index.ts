export type Department = "HR" | "IT" | "Finance" | "Marketing"

export type Difficulty = "easy" | "medium" | "hard"

export interface User {
  id: string
  name: string
  email: string
  department: Department
  avatar_url?: string
}

export interface EmployeeProgress {
  id: string
  user_id: string
  level: number
  xp: number
  daily_streak: number
  hr_xp: number
  it_xp: number
  finance_xp: number
  marketing_xp: number
  completed_challenges: string[] // Array of challenge IDs
  last_login: string
}

export interface Badge {
  id: string
  title: string
  description: string
  icon: string
  criteria: string
}

export interface UserBadge {
  id: string
  user_id: string
  badge_id: string
  earned_at: string
  badge?: Badge
}

export interface Challenge {
  id: string
  title: string
  description: string
  department: Department
  difficulty: Difficulty
  xp_reward: number
  time_estimate: number // in minutes
  prerequisites?: string[] // Array of challenge IDs that must be completed first
}

export interface Mission {
  id: string
  title: string
  description: string
  progress: number
  total: number
  xp_reward: number
}
