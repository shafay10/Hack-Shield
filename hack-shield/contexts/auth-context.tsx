"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import { useRouter } from "next/navigation"

// Define types locally to avoid circular dependencies
interface User {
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

interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
}

type AuthContextType = {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  signIn: (identifier: string, password: string) => Promise<{ success: boolean; error?: string }>
  signOut: () => void
  updateUser: (updates: Partial<User>) => void
  extendSession: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isAuthenticated: false,
  })
  const router = useRouter()

  // Initialize auth service lazily
  const [authService, setAuthService] = useState<any>(null)

  useEffect(() => {
    // Dynamically import the auth service to avoid SSR issues
    const initAuth = async () => {
      try {
        const module = await import("@/lib/auth-service")
        const service = module.default.getInstance()
        setAuthService(service)

        const unsubscribe = service.subscribe(setAuthState)
        return unsubscribe
      } catch (error) {
        console.error("Failed to initialize auth service:", error)
        setAuthState({ user: null, isLoading: false, isAuthenticated: false })
      }
    }

    initAuth()
  }, [])

  // Auto-redirect based on authentication state
  useEffect(() => {
    if (!authState.isLoading && typeof window !== "undefined") {
      if (authState.isAuthenticated && authState.user) {
        const currentPath = window.location.pathname

        // Don't redirect if already on the correct dashboard
        if (authState.user.isAdmin && !currentPath.includes("/admin-dashboard")) {
          router.push("/admin-dashboard")
        } else if (!authState.user.isAdmin && !currentPath.includes("/employee-dashboard")) {
          router.push("/employee-dashboard")
        }
      } else if (!authState.isAuthenticated) {
        const publicPaths = ["/", "/signin", "/signup"]
        const currentPath = window.location.pathname

        if (!publicPaths.includes(currentPath)) {
          router.push("/signin")
        }
      }
    }
  }, [authState.isAuthenticated, authState.isLoading, authState.user, router])

  // Session validation and extension
  useEffect(() => {
    if (authState.isAuthenticated && authService) {
      const interval = setInterval(
        () => {
          if (!authService.isSessionValid()) {
            authService.signOut()
          } else {
            authService.extendSession()
          }
        },
        5 * 60 * 1000,
      ) // Check every 5 minutes

      return () => clearInterval(interval)
    }
  }, [authState.isAuthenticated, authService])

  const signIn = async (identifier: string, password: string) => {
    if (!authService) {
      return { success: false, error: "Authentication service not available" }
    }
    return authService.signIn(identifier, password)
  }

  const signOut = () => {
    if (authService) {
      authService.signOut()
    }
    router.push("/signin")
  }

  const updateUser = (updates: Partial<User>) => {
    if (authService) {
      authService.updateUser(updates)
    }
  }

  const extendSession = () => {
    if (authService) {
      authService.extendSession()
    }
  }

  const value: AuthContextType = {
    user: authState.user,
    isLoading: authState.isLoading,
    isAuthenticated: authState.isAuthenticated,
    signIn,
    signOut,
    updateUser,
    extendSession,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
