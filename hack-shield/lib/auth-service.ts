import { mockEmployees, organizationalAdmin } from "@/data/user"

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

export interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
}

export interface SessionData {
  user: User
  timestamp: number
  expiresAt: number
}

class AuthService {
  private static instance: AuthService
  private subscribers: Array<(state: AuthState) => void> = []
  private state: AuthState = {
    user: null,
    isLoading: true,
    isAuthenticated: false,
  }

  private readonly SESSION_KEY = "hackshield_session"
  private readonly SESSION_DURATION = 8 * 60 * 60 * 1000 // 8 hours

  private constructor() {
    this.initializeAuth()
  }

  static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService()
    }
    return AuthService.instance
  }

  private initializeAuth(): void {
    if (typeof window === "undefined") {
      this.setState({ user: null, isLoading: false, isAuthenticated: false })
      return
    }

    try {
      const sessionData = this.getStoredSession()
      if (sessionData && this.isValidSession(sessionData)) {
        this.setState({
          user: sessionData.user,
          isLoading: false,
          isAuthenticated: true,
        })
      } else {
        this.clearSession()
        this.setState({ user: null, isLoading: false, isAuthenticated: false })
      }
    } catch (error) {
      console.error("Auth initialization error:", error)
      this.clearSession()
      this.setState({ user: null, isLoading: false, isAuthenticated: false })
    }
  }

  private setState(newState: Partial<AuthState>): void {
    this.state = { ...this.state, ...newState }
    this.notifySubscribers()
  }

  private notifySubscribers(): void {
    this.subscribers.forEach((callback) => callback(this.state))
  }

  subscribe(callback: (state: AuthState) => void): () => void {
    this.subscribers.push(callback)
    // Immediately call with current state
    callback(this.state)

    // Return unsubscribe function
    return () => {
      this.subscribers = this.subscribers.filter((sub) => sub !== callback)
    }
  }

  async signIn(identifier: string, password: string): Promise<{ success: boolean; error?: string }> {
    try {
      this.setState({ isLoading: true })

      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Check organizational admin credentials
      if (
        (identifier === organizationalAdmin.email || identifier === organizationalAdmin.username) &&
        password === organizationalAdmin.password
      ) {
        const user: User = {
          id: organizationalAdmin.id,
          name: organizationalAdmin.name,
          username: organizationalAdmin.username,
          email: organizationalAdmin.email,
          department: organizationalAdmin.department,
          level: 1,
          xp: 0,
          avatar: organizationalAdmin.avatar,
          isAdmin: true,
        }

        this.createSession(user)
        this.setState({
          user,
          isLoading: false,
          isAuthenticated: true,
        })

        return { success: true }
      }

      // Check employee credentials
      const employee = mockEmployees.find(
        (emp) => (emp.username === identifier || emp.name === identifier) && emp.password === password,
      )

      if (!employee) {
        this.setState({ isLoading: false })
        return { success: false, error: "Invalid credentials" }
      }

      const user: User = {
        id: employee.id,
        name: employee.name,
        username: employee.username,
        department: employee.department,
        level: employee.level,
        xp: employee.xp,
        avatar: employee.avatar,
        isAdmin: false,
      }

      this.createSession(user)
      this.setState({
        user,
        isLoading: false,
        isAuthenticated: true,
      })

      return { success: true }
    } catch (error) {
      console.error("Sign in error:", error)
      this.setState({ isLoading: false })
      return { success: false, error: "An error occurred during sign in" }
    }
  }

  signOut(): void {
    this.clearSession()
    this.setState({
      user: null,
      isLoading: false,
      isAuthenticated: false,
    })
  }

  updateUser(updates: Partial<User>): void {
    if (!this.state.user) return

    const updatedUser = { ...this.state.user, ...updates }
    this.updateSession(updatedUser)
    this.setState({ user: updatedUser })
  }

  extendSession(): void {
    if (!this.state.isAuthenticated || !this.state.user) return

    const sessionData = this.getStoredSession()
    if (sessionData) {
      sessionData.expiresAt = Date.now() + this.SESSION_DURATION
      this.storeSession(sessionData)
    }
  }

  isSessionValid(): boolean {
    const sessionData = this.getStoredSession()
    return sessionData ? this.isValidSession(sessionData) : false
  }

  private createSession(user: User): void {
    const sessionData: SessionData = {
      user,
      timestamp: Date.now(),
      expiresAt: Date.now() + this.SESSION_DURATION,
    }
    this.storeSession(sessionData)
  }

  private updateSession(user: User): void {
    const sessionData = this.getStoredSession()
    if (sessionData) {
      sessionData.user = user
      this.storeSession(sessionData)
    }
  }

  private storeSession(sessionData: SessionData): void {
    if (typeof window === "undefined") return

    try {
      localStorage.setItem(this.SESSION_KEY, JSON.stringify(sessionData))
    } catch (error) {
      console.error("Failed to store session:", error)
    }
  }

  private getStoredSession(): SessionData | null {
    if (typeof window === "undefined") return null

    try {
      const stored = localStorage.getItem(this.SESSION_KEY)
      return stored ? JSON.parse(stored) : null
    } catch (error) {
      console.error("Failed to parse stored session:", error)
      return null
    }
  }

  private isValidSession(sessionData: SessionData): boolean {
    return Date.now() < sessionData.expiresAt
  }

  private clearSession(): void {
    if (typeof window === "undefined") return

    try {
      localStorage.removeItem(this.SESSION_KEY)
    } catch (error) {
      console.error("Failed to clear session:", error)
    }
  }
}

export default AuthService
