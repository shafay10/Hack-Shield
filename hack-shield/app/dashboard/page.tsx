"use client"

import { useState } from "react"
import { useDashboardData } from "@/hooks/use-dashboard-data"
import { ChallengesPanel } from "@/components/dashboard/challenges-panel"
import { ProgressSidebar } from "@/components/dashboard/progress-sidebar"
import { ChallengeModal } from "@/components/dashboard/challenge-modal"
import { Shield, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Skeleton } from "@/components/ui/skeleton"
import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"
import type { Challenge } from "@/types"

export default function DashboardPage() {
  const router = useRouter()
  const {
    user,
    progress,
    challenges,
    userBadges,
    missions,
    loading,
    error,
    selectedDepartment,
    setSelectedDepartment,
  } = useDashboardData()

  const [startingChallenge, setStartingChallenge] = useState(false)
  const [currentChallenge, setCurrentChallenge] = useState<Challenge | null>(null)
  const [isChallengeModalOpen, setIsChallengeModalOpen] = useState(false)

  const handleStartChallenge = async (challengeId: string) => {
    if (!user || !progress) return

    const challenge = challenges.find((c) => c.id === challengeId)
    if (!challenge) return

    setCurrentChallenge(challenge)
    setIsChallengeModalOpen(true)
  }

  const handleCompleteChallenge = async (challengeId: string) => {
    if (!user || !progress) return

    setStartingChallenge(true)

    try {
      const challenge = challenges.find((c) => c.id === challengeId)
      if (!challenge) return

      // Update progress
      const updatedCompletedChallenges = [...progress.completed_challenges, challengeId]

      // Update department XP
      const deptXpField = `${challenge.department.toLowerCase()}_xp` as keyof typeof progress
      const currentDeptXp = progress[deptXpField] as number

      await supabase.from("employee_progress").upsert({
        user_id: user.id,
        completed_challenges: updatedCompletedChallenges,
        xp: progress.xp + challenge.xp_reward,
        [deptXpField]: currentDeptXp + challenge.xp_reward,
      })

      // Close the modal
      setIsChallengeModalOpen(false)

      // Refresh the page to show updated progress
      window.location.reload()
    } catch (error) {
      console.error("Error completing challenge:", error)
    } finally {
      setStartingChallenge(false)
    }
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push("/signin")
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-10 w-40" />
          </div>

          <div className="flex gap-6">
            <div className="flex-1">
              <Skeleton className="h-8 w-64 mb-6" />
              <Skeleton className="h-10 w-full mb-6" />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[...Array(6)].map((_, i) => (
                  <Skeleton key={i} className="h-64 w-full" />
                ))}
              </div>
            </div>
            <Skeleton className="w-80 h-[600px]" />
          </div>
        </div>
      </div>
    )
  }

  if (error || !user || !progress) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Error Loading Dashboard</h2>
          <p className="text-muted-foreground mb-4">{error || "Failed to load user data"}</p>
          <Button onClick={() => window.location.reload()}>Try Again</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-purple-500" />
            <h1 className="text-2xl font-bold">Hack Shield</h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Avatar>
                <AvatarImage src={user.avatar_url || "/placeholder.svg"} />
                <AvatarFallback className="bg-purple-200 text-purple-800">
                  {user.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.department}</p>
              </div>
            </div>

            <Button variant="outline" size="icon" onClick={handleSignOut}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </header>

        <main className="flex gap-6">
          <ChallengesPanel
            challenges={challenges}
            progress={progress}
            selectedDepartment={selectedDepartment || user.department}
            setSelectedDepartment={setSelectedDepartment}
            onStartChallenge={handleStartChallenge}
          />

          <ProgressSidebar user={user} progress={progress} userBadges={userBadges} missions={missions} />
        </main>
      </div>

      <ChallengeModal
        challenge={currentChallenge}
        isOpen={isChallengeModalOpen}
        onClose={() => setIsChallengeModalOpen(false)}
        onComplete={handleCompleteChallenge}
      />
    </div>
  )
}
