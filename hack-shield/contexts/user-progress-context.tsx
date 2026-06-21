"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { useToast } from "@/components/ui/use-toast"

// Badge definitions
export const BADGES = [
  { id: 1, name: "Bronze Analyst 🥉", requiredQuestions: 10, description: "Completed 10 security questions" },
  { id: 2, name: "Silver Specialist 🥈", requiredQuestions: 20, description: "Completed 20 security questions" },
  { id: 3, name: "Gold Guardian 🥇", requiredQuestions: 30, description: "Completed 30 security questions" },
  { id: 4, name: "Platinum Sentinel 🛡️", requiredQuestions: 40, description: "Completed 40 security questions" },
  { id: 5, name: "Cyber Master 👑", requiredQuestions: 50, description: "Completed 50 security questions" },
]

type Badge = {
  id: number
  name: string
  requiredQuestions: number
  description: string
  earned: boolean
  earnedAt?: Date
}

type UserProgressContextType = {
  correctAnswers: number
  level: number
  xp: number
  badges: Badge[]
  recordCorrectAnswer: (xpEarned?: number) => void
  resetProgress: () => void
}

const UserProgressContext = createContext<UserProgressContextType | undefined>(undefined)

export function UserProgressProvider({ children }: { children: React.ReactNode }) {
  const { toast } = useToast()
  const [correctAnswers, setCorrectAnswers] = useState(0)
  const [level, setLevel] = useState(1)
  const [xp, setXp] = useState(0)
  const [badges, setBadges] = useState<Badge[]>(BADGES.map((badge) => ({ ...badge, earned: false })))

  // Load progress from localStorage on initial render
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedProgress = localStorage.getItem("hackshield_progress")
      if (savedProgress) {
        try {
          const { correctAnswers, level, xp, badges } = JSON.parse(savedProgress)
          setCorrectAnswers(correctAnswers || 0)
          setLevel(level || 1)
          setXp(xp || 0)
          setBadges(badges || BADGES.map((badge) => ({ ...badge, earned: false })))
        } catch (error) {
          console.error("Error parsing saved progress:", error)
        }
      }
    }
  }, [])

  // Save progress to localStorage whenever it changes
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(
        "hackshield_progress",
        JSON.stringify({
          correctAnswers,
          level,
          xp,
          badges,
        }),
      )
    }
  }, [correctAnswers, level, xp, badges])

  // Function to record a correct answer and check for badge awards
  const recordCorrectAnswer = (xpEarned = 10) => {
    // Increment correct answers count
    const newCorrectAnswers = correctAnswers + 1
    setCorrectAnswers(newCorrectAnswers)

    // Add XP
    setXp((prev) => prev + xpEarned)

    // Check if a new badge should be awarded
    const badgeThreshold = Math.floor(newCorrectAnswers / 10) * 10
    if (badgeThreshold > 0 && newCorrectAnswers % 10 === 0) {
      const badgeIndex = badgeThreshold / 10 - 1

      // Make sure the badge index is valid
      if (badgeIndex >= 0 && badgeIndex < BADGES.length) {
        const updatedBadges = [...badges]

        // Only award the badge if it hasn't been earned yet
        if (!updatedBadges[badgeIndex].earned) {
          updatedBadges[badgeIndex].earned = true
          updatedBadges[badgeIndex].earnedAt = new Date()
          setBadges(updatedBadges)

          // Level up the user
          const newLevel = level + 1
          setLevel(newLevel)

          // Show toast notification
          toast({
            title: "🎉 New Badge Earned!",
            description: `Congratulations! You've earned the ${BADGES[badgeIndex].name} badge and advanced to level ${newLevel}!`,
            duration: 5000,
          })
        }
      }
    }
  }

  // Function to reset progress (for testing)
  const resetProgress = () => {
    setCorrectAnswers(0)
    setLevel(1)
    setXp(0)
    setBadges(BADGES.map((badge) => ({ ...badge, earned: false, earnedAt: undefined })))

    if (typeof window !== "undefined") {
      localStorage.removeItem("hackshield_progress")
    }

    toast({
      title: "Progress Reset",
      description: "Your progress has been reset to the beginning.",
      duration: 3000,
    })
  }

  return (
    <UserProgressContext.Provider
      value={{
        correctAnswers,
        level,
        xp,
        badges,
        recordCorrectAnswer,
        resetProgress,
      }}
    >
      {children}
    </UserProgressContext.Provider>
  )
}

export const useUserProgress = () => {
  const context = useContext(UserProgressContext)
  if (context === undefined) {
    throw new Error("useUserProgress must be used within a UserProgressProvider")
  }
  return context
}
