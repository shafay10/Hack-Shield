"use client"

import { useState, useEffect } from "react"
import { Award, TrendingUp } from "lucide-react"
import { useUserProgress } from "@/contexts/user-progress-context"

export function BadgeNotification() {
  const [showBadgeNotification, setShowBadgeNotification] = useState(false)
  const [showLevelNotification, setShowLevelNotification] = useState(false)
  const [badgeName, setBadgeName] = useState("")
  const [newLevel, setNewLevel] = useState(0)
  const { badges, level } = useUserProgress()

  // Store the last badge count and level to detect changes
  const [lastEarnedBadges, setLastEarnedBadges] = useState(0)
  const [lastLevel, setLastLevel] = useState(1)

  useEffect(() => {
    // Count earned badges
    const earnedBadgesCount = badges.filter((badge) => badge.earned).length

    // Check if a new badge was earned
    if (earnedBadgesCount > lastEarnedBadges) {
      // Find the most recently earned badge
      const latestBadge = [...badges]
        .filter((badge) => badge.earned)
        .sort((a, b) => {
          if (!a.earnedAt || !b.earnedAt) return 0
          return new Date(b.earnedAt).getTime() - new Date(a.earnedAt).getTime()
        })[0]

      if (latestBadge) {
        setBadgeName(latestBadge.name)
        setShowBadgeNotification(true)

        // Hide notification after 5 seconds
        setTimeout(() => {
          setShowBadgeNotification(false)
        }, 5000)
      }
    }

    // Check if level increased
    if (level > lastLevel) {
      setNewLevel(level)
      setShowLevelNotification(true)

      // Hide notification after 5 seconds
      setTimeout(() => {
        setShowLevelNotification(false)
      }, 5000)
    }

    // Update the last counts
    setLastEarnedBadges(earnedBadgesCount)
    setLastLevel(level)
  }, [badges, level, lastEarnedBadges, lastLevel])

  return (
    <>
      {/* Badge Notification */}
      {showBadgeNotification && (
        <div className="fixed bottom-4 right-4 bg-purple-600 text-white p-4 rounded-lg shadow-lg z-50 max-w-sm animate-slide-up">
          <div className="flex items-start gap-3">
            <div className="bg-purple-500/30 p-2 rounded-full">
              <Award className="h-6 w-6 text-yellow-300" />
            </div>
            <div>
              <h3 className="font-bold text-lg">New Badge Earned!</h3>
              <p className="text-purple-100">Congratulations! You've earned the {badgeName} badge!</p>
            </div>
          </div>
        </div>
      )}

      {/* Level Up Notification */}
      {showLevelNotification && (
        <div className="fixed bottom-4 right-4 bg-blue-600 text-white p-4 rounded-lg shadow-lg z-50 max-w-sm animate-slide-up">
          <div className="flex items-start gap-3">
            <div className="bg-blue-500/30 p-2 rounded-full">
              <TrendingUp className="h-6 w-6 text-yellow-300" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Level Up!</h3>
              <p className="text-blue-100">Congratulations! You've advanced to level {newLevel}!</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
