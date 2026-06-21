"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function DemoEmployeePage() {
  const router = useRouter()

  useEffect(() => {
    // Set mock employee session
    const mockEmployee = {
      id: "demo-123",
      full_name: "Dua Anjum",
      username: "dua.anjum",
      department: "HR",
      created_at: new Date().toISOString(),
    }

    const mockProgress = {
      xp: 150,
      level: 2,
      completed_challenges: 3,
      badges_count: 1,
    }

    localStorage.setItem("employee_session", JSON.stringify(mockEmployee))
    localStorage.setItem("employee_progress", JSON.stringify(mockProgress))

    // Redirect to employee dashboard
    router.push("/employee-dashboard")
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
        <p className="mt-4 text-purple-200">Setting up demo employee...</p>
      </div>
    </div>
  )
}
