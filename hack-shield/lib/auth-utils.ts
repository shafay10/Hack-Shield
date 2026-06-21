/**
 * Authentication utilities for the Hack Shield application
 * These functions handle user authentication state in a robust way
 */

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
    joinDate: "2023-01-15T00:00:00.000Z",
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
    joinDate: "2023-02-10T00:00:00.000Z",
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
    joinDate: "2023-03-05T00:00:00.000Z",
  },
]

// Login user
export function loginUser(username: string, password: string): boolean {
  try {
    // Find employee
    const employee = employees.find(
      (emp) => (emp.username === username || emp.email === username) && emp.password === password,
    )

    if (!employee) {
      console.error("Invalid credentials")
      return false
    }

    // Create user data without password
    const { password: _, ...userData } = employee

    // Add authentication flag
    const authenticatedUser = {
      ...userData,
      isAuthenticated: true,
      loginTime: Date.now(),
    }

    // Save to localStorage
    localStorage.setItem("hackshield_user", JSON.stringify(authenticatedUser))
    localStorage.setItem("auth_timestamp", Date.now().toString())

    console.log("User logged in successfully:", authenticatedUser.name)
    return true
  } catch (error) {
    console.error("Login error:", error)
    return false
  }
}

// Check if user is logged in
export function isLoggedIn(): boolean {
  try {
    const userJson = localStorage.getItem("hackshield_user")
    if (!userJson) return false

    const user = JSON.parse(userJson)
    return !!user.isAuthenticated
  } catch (error) {
    console.error("Auth check error:", error)
    return false
  }
}

// Get current user
export function getCurrentUser() {
  try {
    const userJson = localStorage.getItem("hackshield_user")
    if (!userJson) return null

    return JSON.parse(userJson)
  } catch (error) {
    console.error("Get user error:", error)
    return null
  }
}

// Logout user
export function logoutUser(): void {
  try {
    // Clear all auth-related data
    localStorage.removeItem("hackshield_user")
    localStorage.removeItem("completed_questions")
    localStorage.removeItem("auth_timestamp")

    console.log("User logged out successfully")
  } catch (error) {
    console.error("Logout error:", error)
  }
}

// Emergency login (bypass normal flow)
export function emergencyLogin(employeeId: string): boolean {
  try {
    const employee = employees.find((emp) => emp.id === employeeId)
    if (!employee) {
      console.error("Employee not found")
      return false
    }

    // Create user data without password
    const { password: _, ...userData } = employee

    // Add authentication flag
    const authenticatedUser = {
      ...userData,
      isAuthenticated: true,
      loginTime: Date.now(),
      emergencyAccess: true,
    }

    // Save to localStorage
    localStorage.setItem("hackshield_user", JSON.stringify(authenticatedUser))
    localStorage.setItem("auth_timestamp", Date.now().toString())

    console.log("Emergency login successful:", authenticatedUser.name)
    return true
  } catch (error) {
    console.error("Emergency login error:", error)
    return false
  }
}
