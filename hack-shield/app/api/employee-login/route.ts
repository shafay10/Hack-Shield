import { NextResponse } from "next/server"
import { mockEmployees } from "@/data/mock-employees"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { username, password } = body

    // Find the employee
    const employee = mockEmployees.find(
      (emp) => (emp.username === username || emp.email === username) && emp.password === password,
    )

    if (employee) {
      return NextResponse.json({
        success: true,
        user: {
          id: employee.id,
          name: employee.name,
          username: employee.username,
          email: employee.email,
          department: employee.department,
          level: employee.level,
          xp: employee.xp,
          avatar: employee.avatar,
          isAdmin: false,
          joinDate: employee.joinDate,
        },
      })
    } else {
      return NextResponse.json({ success: false, error: "Invalid credentials" }, { status: 401 })
    }
  } catch (error) {
    return NextResponse.json({ success: false, error: "Server error" }, { status: 500 })
  }
}
