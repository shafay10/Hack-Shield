"use server"

import { cookies } from "next/headers"

// Mock user database - in a real app, this would be a database
const MOCK_USERS = [
  {
    id: "1",
    email: "admin@hackshield.com",
    password: "password123", // In a real app, this would be hashed
    name: "Admin User",
    role: "admin",
  },
  {
    id: "2",
    email: "user@example.com",
    password: "password123", // In a real app, this would be hashed
    name: "Demo User",
    role: "user",
  },
]

export type User = {
  id: string
  email: string
  name: string
  role: string
}

export type Session = {
  user: User
  expires: string
}

export async function signIn(email: string, password: string) {
  // In a real app, you would validate credentials against a database
  // and use proper password hashing
  const user = MOCK_USERS.find((u) => u.email === email && u.password === password)

  if (!user) {
    return { success: false, error: "Invalid credentials" }
  }

  // Create a session that expires in 24 hours
  const session: Session = {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    },
    expires: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  }

  // Store the session in a cookie
  cookies().set("session", JSON.stringify(session), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24, // 24 hours
    path: "/",
  })

  return { success: true }
}

export async function signOut() {
  cookies().delete("session")
  return { success: true }
}

export async function getSession(): Promise<Session | null> {
  const sessionCookie = cookies().get("session")

  if (!sessionCookie) {
    return null
  }

  const session: Session = JSON.parse(sessionCookie.value)

  // Check if the session has expired
  if (new Date(session.expires) < new Date()) {
    cookies().delete("session")
    return null
  }

  return session
}

export async function getCurrentUser(): Promise<User | null> {
  const session = await getSession()
  return session?.user || null
}
