import type { User } from "@/types/dashboard"

// Mock user data
export const mockUser: User = {
  id: "1",
  name: "Dua Anjum",
  email: "dua.anjum@sheildhack.com",
  department: "IT",
  position: "Security Specialist",
  level: 1,
  xp: 450,
  streakDays: 3,
  totalChallengesCompleted: 12,
  departmentProgress: {
    HR: 15,
    IT: 30,
    Finance: 20,
    Marketing: 25,
  },
}

// Badge data
export const badgeData = [
  {
    id: 1,
    name: "First Steps",
    description: "Complete your first challenge",
    icon: "🏆",
    unlocked: true,
  },
  {
    id: 2,
    name: "IT Expert",
    description: "Complete all IT challenges",
    icon: "💻",
    unlocked: false,
  },
  {
    id: 3,
    name: "Security Guardian",
    description: "Achieve 100% in security assessment",
    icon: "🛡️",
    unlocked: false,
  },
  {
    id: 4,
    name: "Perfect Score",
    description: "Get all answers correct in a challenge",
    icon: "⭐",
    unlocked: true,
  },
  {
    id: 5,
    name: "Streak Master",
    description: "Maintain a 7-day streak",
    icon: "🔥",
    unlocked: false,
  },
  {
    id: 6,
    name: "Team Player",
    description: "Complete a team challenge",
    icon: "👥",
    unlocked: false,
  },
  {
    id: 7,
    name: "Knowledge Seeker",
    description: "Complete challenges in all departments",
    icon: "📚",
    unlocked: false,
  },
  {
    id: 8,
    name: "Rising Star",
    description: "Reach level 10",
    icon: "🌟",
    unlocked: false,
  },
]

// XP growth data
export const xpGrowthData = [
  { month: "Jan", xp: 50 },
  { month: "Feb", xp: 120 },
  { month: "Mar", xp: 200 },
  { month: "Apr", xp: 280 },
  { month: "May", xp: 350 },
  { month: "Jun", xp: 450 },
]
