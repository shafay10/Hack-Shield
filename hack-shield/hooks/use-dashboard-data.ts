"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import type { User, EmployeeProgress, Challenge, Badge, UserBadge, Mission, Department } from "@/types"

export function useDashboardData() {
  const [user, setUser] = useState<User | null>(null)
  const [progress, setProgress] = useState<EmployeeProgress | null>(null)
  const [challenges, setChallenges] = useState<Challenge[]>([])
  const [userBadges, setUserBadges] = useState<UserBadge[]>([])
  const [badges, setBadges] = useState<Badge[]>([])
  const [missions, setMissions] = useState<Mission[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null)

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        setLoading(true)

        // Get current authenticated user
        const {
          data: { user: authUser },
          error: authError,
        } = await supabase.auth.getUser()

        if (authError) throw new Error(authError.message)
        if (!authUser) throw new Error("No authenticated user found")

        // Fetch user profile
        const { data: userData, error: userError } = await supabase
          .from("users")
          .select("*")
          .eq("id", authUser.id)
          .single()

        if (userError) throw new Error(userError.message)
        setUser(userData)
        setSelectedDepartment(userData.department)

        // Fetch employee progress
        const { data: progressData, error: progressError } = await supabase
          .from("employee_progress")
          .select("*")
          .eq("user_id", authUser.id)
          .single()

        if (progressError && progressError.code !== "PGRST116") {
          throw new Error(progressError.message)
        }
        setProgress(
          progressData || {
            id: "",
            user_id: authUser.id,
            level: 1,
            xp: 0,
            daily_streak: 0,
            hr_xp: 0,
            it_xp: 0,
            finance_xp: 0,
            marketing_xp: 0,
            completed_challenges: [],
            last_login: new Date().toISOString(),
          },
        )

        // Fetch challenges
        const { data: challengesData, error: challengesError } = await supabase.from("challenges").select("*")

        if (challengesError) throw new Error(challengesError.message)
        setChallenges(challengesData || [])

        // Fetch badges
        const { data: badgesData, error: badgesError } = await supabase.from("badges").select("*")

        if (badgesError) throw new Error(badgesError.message)
        setBadges(badgesData || [])

        // Fetch user badges
        const { data: userBadgesData, error: userBadgesError } = await supabase
          .from("user_badges")
          .select("*, badge:badges(*)")
          .eq("user_id", authUser.id)

        if (userBadgesError) throw new Error(userBadgesError.message)
        setUserBadges(userBadgesData || [])

        // Generate missions based on user progress
        const generatedMissions: Mission[] = [
          {
            id: "1",
            title: `Complete 3 ${userData.department} Challenges`,
            description: `Enhance your ${userData.department} security knowledge`,
            progress:
              progressData?.completed_challenges.filter((id) =>
                challengesData?.find((c) => c.id === id && c.department === userData.department),
              ).length || 0,
            total: 3,
            xp_reward: 100,
          },
          {
            id: "2",
            title: "Earn 5 Badges",
            description: "Collect badges by completing challenges",
            progress: userBadgesData?.length || 0,
            total: 5,
            xp_reward: 200,
          },
          {
            id: "3",
            title: "Maintain a 5-Day Streak",
            description: "Log in and complete at least one challenge daily",
            progress: progressData?.daily_streak || 0,
            total: 5,
            xp_reward: 150,
          },
        ]

        setMissions(generatedMissions)
      } catch (err: any) {
        console.error("Error fetching dashboard data:", err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  return {
    user,
    progress,
    challenges,
    userBadges,
    badges,
    missions,
    loading,
    error,
    selectedDepartment,
    setSelectedDepartment,
  }
}
