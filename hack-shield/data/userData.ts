export interface User {
  id: string
  name: string
  department: string
  level: number
  xp: number
  avatar: string
}

export interface DepartmentProgress {
  department: string
  xp: number
  totalQuestions: number
  completedQuestions: number
  progress: number
}

// Mock leaderboard data with the specified users
export const leaderboardUsers: User[] = [
  {
    id: "user-1",
    name: "Dua Anjum",
    department: "IT",
    level: 1,
    xp: 450,
    avatar: "DA",
  },
  {
    id: "user-2",
    name: "Muhammad Shafay",
    department: "Finance",
    level: 2,
    xp: 780,
    avatar: "MS",
  },
  {
    id: "user-3",
    name: "Tehreem Abid",
    department: "Marketing",
    level: 1,
    xp: 520,
    avatar: "TA",
  },
]

// Initial department progress for the current user
export const initialDepartmentProgress: DepartmentProgress[] = [
  {
    department: "HR",
    xp: 60,
    totalQuestions: 10,
    completedQuestions: 2,
    progress: 20,
  },
  {
    department: "IT",
    xp: 120,
    totalQuestions: 10,
    completedQuestions: 3,
    progress: 30,
  },
  {
    department: "Finance",
    xp: 40,
    totalQuestions: 10,
    completedQuestions: 1,
    progress: 10,
  },
  {
    department: "Marketing",
    xp: 80,
    totalQuestions: 10,
    completedQuestions: 2,
    progress: 20,
  },
]

// Current user data
export const currentUser: User = {
  id: "user-1",
  name: "Dua Anjum",
  department: "IT",
  level: 1,
  xp: 450,
  avatar: "DA",
}
