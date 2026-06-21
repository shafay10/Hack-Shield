import { type NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"
import { supabase } from "@/lib/supabase"

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json()

    // Call the authenticate_employee RPC function
    const { data, error } = await supabase.rpc("authenticate_employee", {
      p_username: username,
      p_password: password,
    })

    if (error) {
      return NextResponse.json({ error: "Authentication failed" }, { status: 401 })
    }

    if (!data || data.length === 0) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    // Set a cookie for the session
    // In a real app, you would use Supabase Auth or a more secure solution
    cookies().set("employee_session", JSON.stringify(data[0]), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24, // 1 day
      path: "/",
    })

    return NextResponse.json({
      success: true,
      user: data[0],
    })
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
