/**
 * Simple Authentication Utility
 *
 * This is a simplified authentication system that uses localStorage
 * to store user session data. It provides basic functions for login,
 * logout, and checking authentication status.
 */

// Session key in localStorage
const AUTH_KEY = "hackshield_session"

// Mock employee data
export const employees = [
  {
    id: "1",
    name: "Dua Anjum",
    username: "dua.anjum",
    email: "dua.anjum@example.com",
    password: "password123",
    department: "IT",
    level: 2,
    xp: 450,
    avatar: "D",
  },
  {
    id: "2",
    name: "Muhammad Shafay",
    username: "muhammad.shafay",
    email: "muhammad.shafay@example.com",
    password: "password123",
    department: "Finance",
    level: 3,
    xp: 780,
    avatar: "M",
  },
  {
    id: "3",
    name: "Tehreem Abid",
    username: "tehreem.abid",
    email: "tehreem.abid@example.com",
    password: "password123",
    department: "Marketing",
    level: 2,
    xp: 520,
    avatar: "T",
  },
]

// Admin user
export const admin = {
  id: "admin1",
  name: "Admin User",
  username: "admin",
  email: "admin@example.com",
  password: "admin123",
  department: "Administration",
  level: 10,
  xp: 9999,
  avatar: "A",
  isAdmin: true,
}

// User type definition
export interface User {
  id: string
  name: string
  username: string
  email?: string
  department: string
  level: number
  xp: number
  avatar: string
  isAdmin?: boolean
}

// Session type definition
export interface Session {
  user: User
  expiresAt: number
}

/**
 * Login function
 * @param username Username or email
 * @param password Password
 * @returns Success status and user data if successful
 */
export function login(username: string, password: string): { success: boolean; user?: User; error?: string } {
  console.log(`[Auth] Login attempt for: ${username}`)

  // Check admin credentials
  if ((username === admin.username || username === admin.email) && password === admin.password) {
    const user = {
      id: admin.id,
      name: admin.name,
      username: admin.username,
      email: admin.email,
      department: admin.department,
      level: admin.level,
      xp: admin.xp,
      avatar: admin.avatar,
      isAdmin: true,
    }

    // Create session
    createSession(user)
    console.log(`[Auth] Admin login successful: ${user.name}`)
    return { success: true, user }
  }

  // Check employee credentials
  const employee = employees.find(
    (emp) => (emp.username === username || emp.email === username) && emp.password === password,
  )

  if (!employee) {
    console.log(`[Auth] Login failed: Invalid credentials for ${username}`)
    return { success: false, error: "Invalid username or password" }
  }

  // Create user object without password
  const user: User = {
    id: employee.id,
    name: employee.name,
    username: employee.username,
    email: employee.email,
    department: employee.department,
    level: employee.level,
    xp: employee.xp,
    avatar: employee.avatar,
    isAdmin: false,
  }

  // Create session
  createSession(user)
  console.log(`[Auth] Employee login successful: ${user.name}`)
  return { success: true, user }
}

/**
 * Create a new session
 * @param user User data
 */
function createSession(user: User): void {
  if (typeof window === "undefined") return

  // Session expires in 8 hours
  const expiresAt = Date.now() + 8 * 60 * 60 * 1000

  // Create session object
  const session: Session = {
    user,
    expiresAt,
  }

  // Store session in localStorage
  try {
    localStorage.setItem(AUTH_KEY, JSON.stringify(session))
    console.log(`[Auth] Session created for: ${user.name}, expires: ${new Date(expiresAt).toLocaleString()}`)
  } catch (error) {
    console.error("[Auth] Failed to store session:", error)
  }
}

/**
 * Get current session
 * @returns Session object or null if no session
 */
export function getSession(): Session | null {
  if (typeof window === "undefined") return null

  try {
    const sessionData = localStorage.getItem(AUTH_KEY)
    if (!sessionData) {
      console.log("[Auth] No session found")
      return null
    }

    const session: Session = JSON.parse(sessionData)

    // Check if session is expired
    if (Date.now() > session.expiresAt) {
      console.log("[Auth] Session expired, clearing")
      logout()
      return null
    }

    console.log(`[Auth] Session found for: ${session.user.name}`)
    return session
  } catch (error) {
    console.error("[Auth] Failed to parse session:", error)
    return null
  }
}

/**
 * Get current user
 * @returns User object or null if not authenticated
 */
export function getCurrentUser(): User | null {
  const session = getSession()
  return session ? session.user : null
}

/**
 * Check if user is authenticated
 * @returns True if authenticated
 */
export function isAuthenticated(): boolean {
  return getSession() !== null
}

/**
 * Check if user is admin
 * @returns True if admin
 */
export function isAdmin(): boolean {
  const user = getCurrentUser()
  return user ? !!user.isAdmin : false
}

/**
 * Logout function
 */
export function logout(): void {
  if (typeof window === "undefined") return

  console.log("[Auth] Logging out user")

  try {
    // Clear session
    localStorage.removeItem(AUTH_KEY)

    // Clear other user data
    localStorage.removeItem("completed_questions")

    console.log("[Auth] User logged out successfully")
  } catch (error) {
    console.error("[Auth] Failed to logout:", error)
  }
}

/**
 * Update user data
 * @param updates User data updates
 */
export function updateUser(updates: Partial<User>): void {
  const session = getSession()
  if (!session) return

  // Update user data
  const updatedUser = { ...session.user, ...updates }

  // Update session
  createSession(updatedUser)
  console.log(`[Auth] User data updated for: ${updatedUser.name}`)
}

/**
 * Direct login for testing
 * @param userId User ID to login as
 * @returns Success status
 */
export function directLogin(userId: string): boolean {
  console.log(`[Auth] Direct login attempt for ID: ${userId}`)

  // Check if admin
  if (userId === admin.id) {
    const user = {
      id: admin.id,
      name: admin.name,
      username: admin.username,
      email: admin.email,
      department: admin.department,
      level: admin.level,
      xp: admin.xp,
      avatar: admin.avatar,
      isAdmin: true,
    }

    createSession(user)
    console.log(`[Auth] Direct admin login successful: ${user.name}`)
    return true
  }

  // Find employee
  const employee = employees.find((emp) => emp.id === userId)
  if (!employee) {
    console.log(`[Auth] Direct login failed: User ID not found: ${userId}`)
    return false
  }

  // Create user object
  const user: User = {
    id: employee.id,
    name: employee.name,
    username: employee.username,
    email: employee.email,
    department: employee.department,
    level: employee.level,
    xp: employee.xp,
    avatar: employee.avatar,
    isAdmin: false,
  }

  // Create session
  createSession(user)
  console.log(`[Auth] Direct employee login successful: ${user.name}`)
  return true
}
