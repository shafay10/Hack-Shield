import { supabase } from "./supabase"
import type { Database } from "@/types/supabase"

export type Employee = Database["public"]["Tables"]["employees"]["Row"]
export type EmployeeProgress = Database["public"]["Tables"]["employee_progress"]["Row"]
export type Badge = Database["public"]["Tables"]["badges"]["Row"]
export type Challenge = Database["public"]["Tables"]["challenges"]["Row"]

// Authentication functions
export async function loginEmployee(username: string, password: string) {
  try {
    const { data, error } = await supabase.rpc("authenticate_employee", {
      p_username: username,
      p_password: password,
    })

    if (error) throw error

    if (data && data.length > 0) {
      // Store employee in local storage
      localStorage.setItem("employee", JSON.stringify(data[0]))
      return data[0]
    }

    return null
  } catch (error) {
    console.error("Error logging in:", error)
    return null
  }
}

export function logoutEmployee() {
  localStorage.removeItem("employee")
}

export function getCurrentEmployee(): Employee | null {
  if (typeof window === "undefined") return null

  const employeeJson = localStorage.getItem("employee")
  if (!employeeJson) return null

  try {
    return JSON.parse(employeeJson)
  } catch (error) {
    console.error("Error parsing employee from localStorage:", error)
    return null
  }
}

// Employee management functions
export async function addEmployee(fullName: string, username: string, password: string, department: string) {
  try {
    // Get organization ID (assuming there's only one organization for now)
    const { data: orgData } = await supabase.from("organizations").select("id").limit(1).single()

    if (!orgData) throw new Error("Organization not found")

    const { data, error } = await supabase.rpc("add_employee", {
      p_full_name: fullName,
      p_username: username,
      p_password: password,
      p_department: department,
      p_organization_id: orgData.id,
    })

    if (error) throw error

    return data
  } catch (error) {
    console.error("Error adding employee:", error)
    throw error
  }
}

export async function getEmployeeProgress(employeeId: string) {
  try {
    const { data, error } = await supabase.from("employee_progress").select("*").eq("employee_id", employeeId).single()

    if (error) throw error

    return data
  } catch (error) {
    console.error("Error getting employee progress:", error)
    return null
  }
}

export async function getEmployeeBadges(employeeId: string) {
  try {
    const { data, error } = await supabase
      .from("employee_badges")
      .select(`
        *,
        badge:badges(*)
      `)
      .eq("employee_id", employeeId)

    if (error) throw error

    return data
  } catch (error) {
    console.error("Error getting employee badges:", error)
    return []
  }
}

export async function getEmployeeChallenges(employeeId: string) {
  try {
    const { data, error } = await supabase
      .from("employee_challenges")
      .select(`
        *,
        challenge:challenges(*)
      `)
      .eq("employee_id", employeeId)

    if (error) throw error

    return data
  } catch (error) {
    console.error("Error getting employee challenges:", error)
    return []
  }
}

export async function updateEmployeeXP(employeeId: string, xpEarned: number) {
  try {
    const { data, error } = await supabase.rpc("update_employee_xp", {
      p_employee_id: employeeId,
      p_xp_earned: xpEarned,
    })

    if (error) throw error

    // Check for new badges
    const badgesResult = await supabase.rpc("check_and_award_badges", {
      p_employee_id: employeeId,
    })

    return {
      progress: data[0],
      newBadges: badgesResult.data || [],
    }
  } catch (error) {
    console.error("Error updating employee XP:", error)
    throw error
  }
}

export async function completeChallenge(employeeId: string, challengeId: string) {
  try {
    // First, check if already completed
    const { data: existingData } = await supabase
      .from("employee_challenges")
      .select("id")
      .eq("employee_id", employeeId)
      .eq("challenge_id", challengeId)
      .maybeSingle()

    if (existingData) {
      // Already completed
      return { alreadyCompleted: true }
    }

    // Get challenge XP reward
    const { data: challengeData } = await supabase.from("challenges").select("xp_reward").eq("id", challengeId).single()

    if (!challengeData) throw new Error("Challenge not found")

    // Mark challenge as completed
    const { error: insertError } = await supabase.from("employee_challenges").insert({
      employee_id: employeeId,
      challenge_id: challengeId,
    })

    if (insertError) throw insertError

    // Update XP
    const xpResult = await updateEmployeeXP(employeeId, challengeData.xp_reward)

    return {
      alreadyCompleted: false,
      xpEarned: challengeData.xp_reward,
      ...xpResult,
    }
  } catch (error) {
    console.error("Error completing challenge:", error)
    throw error
  }
}

export async function getAllEmployees() {
  try {
    const { data, error } = await supabase
      .from("employees")
      .select(`
        *,
        progress:employee_progress(xp, level),
        badges:employee_badges(
          badge:badges(name, image_url)
        ),
        challenges:employee_challenges(id)
      `)
      .neq("username", "admin") // Exclude admin user

    if (error) throw error

    return data.map((employee) => ({
      ...employee,
      progress: employee.progress[0] || { xp: 0, level: 1 },
      badgeCount: employee.badges.length,
      challengeCount: employee.challenges.length,
    }))
  } catch (error) {
    console.error("Error getting all employees:", error)
    return []
  }
}

export async function deleteEmployee(employeeId: string) {
  try {
    const { error } = await supabase.from("employees").delete().eq("id", employeeId)

    if (error) throw error

    return true
  } catch (error) {
    console.error("Error deleting employee:", error)
    throw error
  }
}
