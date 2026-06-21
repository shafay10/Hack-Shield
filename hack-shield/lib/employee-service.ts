import { supabase } from "./supabase"
import { mockEmployees, leaderboardUsers } from "@/data/user"

export interface Employee {
  id: string
  name: string
  department: string
  level: number
  xp: number
  avatar: string
  username: string
  password: string
}

export interface LeaderboardUser {
  id: string
  name: string
  department: string
  level: number
  xp: number
  avatar: string
}

// Get all employees (mock + localStorage)
export const getAllEmployees = (): Employee[] => {
  const storedEmployees = localStorage.getItem("employees")
  if (storedEmployees) {
    const parsedEmployees = JSON.parse(storedEmployees)
    // Merge with mock employees, avoiding duplicates
    const allEmployees = [...mockEmployees]
    parsedEmployees.forEach((emp: Employee) => {
      if (!allEmployees.find((e) => e.id === emp.id)) {
        allEmployees.push(emp)
      }
    })
    return allEmployees
  }
  return mockEmployees
}

// Get leaderboard users (mock + localStorage)
export const getLeaderboardUsers = (): LeaderboardUser[] => {
  const storedLeaderboard = localStorage.getItem("leaderboardUsers")
  if (storedLeaderboard) {
    const parsedLeaderboard = JSON.parse(storedLeaderboard)
    // Merge with mock leaderboard, avoiding duplicates
    const allUsers = [...leaderboardUsers]
    parsedLeaderboard.forEach((user: LeaderboardUser) => {
      if (!allUsers.find((u) => u.id === user.id)) {
        allUsers.push(user)
      }
    })
    return allUsers.sort((a, b) => b.xp - a.xp) // Sort by XP descending
  }
  return leaderboardUsers.sort((a, b) => b.xp - a.xp)
}

// Add new employee
export const addEmployee = (employee: Employee): void => {
  // Add to employees
  const existingEmployees = JSON.parse(localStorage.getItem("employees") || "[]")
  const updatedEmployees = [...existingEmployees, employee]
  localStorage.setItem("employees", JSON.stringify(updatedEmployees))

  // Add to leaderboard
  const leaderboardEntry: LeaderboardUser = {
    id: employee.id,
    name: employee.name,
    department: employee.department,
    level: employee.level,
    xp: employee.xp,
    avatar: employee.avatar,
  }

  const existingLeaderboard = JSON.parse(localStorage.getItem("leaderboardUsers") || "[]")
  const updatedLeaderboard = [...existingLeaderboard, leaderboardEntry]
  localStorage.setItem("leaderboardUsers", JSON.stringify(updatedLeaderboard))
}

// Delete employee
export const deleteEmployee = (id: string): void => {
  // Remove from employees
  const storedEmployees = JSON.parse(localStorage.getItem("employees") || "[]")
  const updatedEmployees = storedEmployees.filter((emp: Employee) => emp.id !== id)
  localStorage.setItem("employees", JSON.stringify(updatedEmployees))

  // Remove from leaderboard
  const storedLeaderboard = JSON.parse(localStorage.getItem("leaderboardUsers") || "[]")
  const updatedLeaderboard = storedLeaderboard.filter((user: LeaderboardUser) => user.id !== id)
  localStorage.setItem("leaderboardUsers", JSON.stringify(updatedLeaderboard))
}

export async function getAllEmployeesSupabase() {
  try {
    const { data, error } = await supabase
      .from("employees")
      .select(`
        *,
        progress:employee_progress(xp, level, correct_answers),
        badges:employee_badges(
          badge:badges(*)
        ),
        completed_questions:employee_completed_questions(id)
      `)
      .eq("is_admin", false)
      .order("created_at", { ascending: false })

    if (error) throw error

    return data.map((employee) => ({
      ...employee,
      progress: employee.progress[0] || { xp: 0, level: 1, correct_answers: 0 },
      badgeCount: employee.badges?.length || 0,
      completedQuestionCount: employee.completed_questions?.length || 0,
    }))
  } catch (error) {
    console.error("Error fetching employees:", error)
    return []
  }
}

export async function addEmployeeSupabase(fullName: string, username: string, password: string, department: string) {
  try {
    // Get organization ID
    const { data: orgData, error: orgError } = await supabase.from("organizations").select("id").limit(1).single()

    if (orgError || !orgData) {
      throw new Error("Organization not found. Please run the database setup script.")
    }

    // Check if username already exists
    const { data: existingUser } = await supabase.from("employees").select("username").eq("username", username).single()

    if (existingUser) {
      throw new Error("Username already exists")
    }

    // Generate email if not provided
    const email = `${username}@hackshield.com`

    // Use Supabase RPC to create employee with proper password hashing
    const { data, error } = await supabase.rpc("create_employee", {
      p_full_name: fullName,
      p_username: username,
      p_email: email,
      p_password: password,
      p_department: department,
      p_organization_id: orgData.id,
    })

    if (error) {
      // Fallback to direct insert if RPC doesn't exist
      const { data: newEmployee, error: insertError } = await supabase
        .from("employees")
        .insert([
          {
            full_name: fullName,
            username,
            email,
            password_hash: `temp_${password}`, // Temporary - should be hashed
            department,
            organization_id: orgData.id,
            is_admin: false,
          },
        ])
        .select()
        .single()

      if (insertError) throw insertError

      // Initialize employee progress
      await supabase.from("employee_progress").insert([
        {
          employee_id: newEmployee.id,
          xp: 0,
          level: 1,
          correct_answers: 0,
        },
      ])

      return newEmployee
    }

    return data
  } catch (error) {
    console.error("Error adding employee:", error)
    throw error
  }
}

export async function deleteEmployeeSupabase(employeeId: string) {
  try {
    const { error } = await supabase.from("employees").delete().eq("id", employeeId).eq("is_admin", false) // Prevent deleting admin users

    if (error) throw error
    return true
  } catch (error) {
    console.error("Error deleting employee:", error)
    throw error
  }
}

export async function getEmployeeProgress(employeeId: string) {
  try {
    const { data, error } = await supabase.from("employee_progress").select("*").eq("employee_id", employeeId).single()

    if (error) throw error
    return data
  } catch (error) {
    console.error("Error fetching employee progress:", error)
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
    console.error("Error fetching employee badges:", error)
    return []
  }
}

export async function getEmployeeCompletedQuestions(employeeId: string) {
  try {
    const { data, error } = await supabase
      .from("employee_completed_questions")
      .select("*")
      .eq("employee_id", employeeId)

    if (error) throw error
    return data
  } catch (error) {
    console.error("Error fetching completed questions:", error)
    return []
  }
}

export async function completeQuestion(employeeId: string, questionId: string, department: string, xpEarned: number) {
  try {
    // Check if question is already completed
    const { data: existingCompletion } = await supabase
      .from("employee_completed_questions")
      .select("id")
      .eq("employee_id", employeeId)
      .eq("question_id", questionId)
      .single()

    if (existingCompletion) {
      throw new Error("Question already completed")
    }

    // Record the completed question
    const { error: completionError } = await supabase.from("employee_completed_questions").insert([
      {
        employee_id: employeeId,
        question_id: questionId,
        department: department,
        xp_earned: xpEarned,
      },
    ])

    if (completionError) throw completionError

    // Update employee progress
    const { data: currentProgress, error: progressError } = await supabase
      .from("employee_progress")
      .select("*")
      .eq("employee_id", employeeId)
      .single()

    if (progressError) throw progressError

    const newXp = (currentProgress.xp || 0) + xpEarned
    const newCorrectAnswers = (currentProgress.correct_answers || 0) + 1
    const newLevel = Math.floor(newXp / 100) + 1

    const { error: updateError } = await supabase
      .from("employee_progress")
      .update({
        xp: newXp,
        level: newLevel,
        correct_answers: newCorrectAnswers,
      })
      .eq("employee_id", employeeId)

    if (updateError) throw updateError

    // Check for badge eligibility
    if (newCorrectAnswers === 1) {
      const { data: badge } = await supabase.from("badges").select("id").eq("name", "Cybersecurity Novice").single()

      if (badge) {
        await supabase
          .from("employee_badges")
          .insert([
            {
              employee_id: employeeId,
              badge_id: badge.id,
            },
          ])
          .select()
      }
    }

    return {
      xp: newXp,
      level: newLevel,
      correct_answers: newCorrectAnswers,
      leveledUp: newLevel > (currentProgress.level || 1),
    }
  } catch (error) {
    console.error("Error completing question:", error)
    throw error
  }
}

export async function getDepartmentProgress(employeeId: string) {
  try {
    const { data, error } = await supabase
      .from("employee_completed_questions")
      .select("department, xp_earned")
      .eq("employee_id", employeeId)

    if (error) throw error

    const departmentXp: Record<string, number> = {}
    data.forEach((item) => {
      const dept = item.department
      departmentXp[dept] = (departmentXp[dept] || 0) + item.xp_earned
    })

    return departmentXp
  } catch (error) {
    console.error("Error fetching department progress:", error)
    return {}
  }
}
