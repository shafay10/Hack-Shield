import { supabase } from "./supabase"

// Function to get completed questions for an employee
export async function getCompletedQuestions(employeeId: string) {
  const { data, error } = await supabase.from("employee_completed_questions").select("*").eq("employee_id", employeeId)

  if (error) {
    console.error("Error fetching completed questions:", error)
    throw error
  }

  return data || []
}

// Function to complete a question
export async function completeQuestion(employeeId: string, questionId: string, department: string, xpEarned: number) {
  try {
    const response = await fetch("/api/complete-question", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        questionId,
        department,
        xpEarned,
      }),
    })

    if (!response.ok) {
      throw new Error(`Error: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error("Error completing question:", error)
    throw error
  }
}
