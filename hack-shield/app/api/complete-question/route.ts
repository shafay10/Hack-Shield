import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"
import { cookies } from "next/headers"

export async function POST(request: Request) {
  try {
    // Get the current employee from the session
    const employeeJson = cookies().get("employee_session")?.value

    if (!employeeJson) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    const employee = JSON.parse(employeeJson)

    // Get request body
    const { questionId, department, xpEarned } = await request.json()

    // Check if question is already completed
    const { data: existingCompletion } = await supabase
      .from("employee_completed_questions")
      .select("*")
      .eq("employee_id", employee.id)
      .eq("question_id", questionId)
      .single()

    if (existingCompletion) {
      return NextResponse.json({
        message: "Question already completed",
        level_up: false,
        badges_earned: [],
      })
    }

    // Record the completion in employee_completed_questions
    const { error: completionError } = await supabase.from("employee_completed_questions").insert({
      employee_id: employee.id,
      question_id: questionId,
      completed_at: new Date().toISOString(),
    })

    if (completionError) {
      console.error("Error recording question completion:", completionError)
      return NextResponse.json({ error: "Failed to record completion" }, { status: 500 })
    }

    // Update the employee's XP and check for level up
    // Get current progress
    const { data: currentProgress } = await supabase
      .from("employee_progress")
      .select("*")
      .eq("employee_id", employee.id)
      .single()

    if (!currentProgress) {
      // Create initial progress record if it doesn't exist
      await supabase.from("employee_progress").insert({
        employee_id: employee.id,
        xp: xpEarned,
        level: 1,
      })

      return NextResponse.json({
        message: "Question completed successfully",
        xp_earned: xpEarned,
        level_up: false,
        badges_earned: [],
      })
    }

    // Add XP
    const newXp = currentProgress.xp + xpEarned

    // Calculate level (simple formula: level = 1 + floor(xp / 100))
    const newLevel = 1 + Math.floor(newXp / 100)
    const levelUp = newLevel > currentProgress.level

    // Update progress
    await supabase
      .from("employee_progress")
      .update({
        xp: newXp,
        level: newLevel,
      })
      .eq("employee_id", employee.id)

    // Check for badges
    // For simplicity, let's award a badge for first completion in each department
    const { data: departmentCompletions } = await supabase
      .from("employee_completed_questions")
      .select("*")
      .eq("employee_id", employee.id)
      .filter("question_id", "ilike", `%${department}%`)

    const badgesEarned = []

    // If this is their first completion in this department
    if (departmentCompletions && departmentCompletions.length === 1) {
      // Get the badge for this department (if it exists)
      const { data: departmentBadge } = await supabase
        .from("badges")
        .select("*")
        .eq("name", `${department} Beginner`)
        .single()

      if (departmentBadge) {
        // Award the badge
        await supabase
          .from("employee_badges")
          .insert({
            employee_id: employee.id,
            badge_id: departmentBadge.id,
            awarded_at: new Date().toISOString(),
          })
          .select()

        badgesEarned.push({
          badge_id: departmentBadge.id,
          badge_name: departmentBadge.name,
        })
      }
    }

    return NextResponse.json({
      message: "Question completed successfully",
      xp_earned: xpEarned,
      level_up: levelUp,
      new_level: newLevel,
      badges_earned: badgesEarned,
    })
  } catch (error) {
    console.error("Error in complete-question API:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
