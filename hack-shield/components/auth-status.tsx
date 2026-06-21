"use client"

import Link from "next/link"
import { useAuth } from "@/contexts/auth-context"

export function AuthStatus() {
  const { user, signOut, isLoading } = useAuth()

  if (isLoading) {
    return (
      <nav className="flex gap-4">
        <div className="h-4 w-16 bg-gray-200 dark:bg-gray-800 animate-pulse rounded"></div>
      </nav>
    )
  }

  if (!user) {
    return (
      <nav className="flex gap-4">
        <Link href="/signin" className="text-sm font-medium hover:text-purple-500 transition-colors">
          Sign In
        </Link>
        <Link href="/signup" className="text-sm font-medium hover:text-purple-500 transition-colors">
          Sign Up
        </Link>
      </nav>
    )
  }

  return (
    <div className="flex items-center gap-4">
      <Link
        href={user.role === "admin" ? "/admin-dashboard" : "/employee-dashboard"}
        className="text-sm font-medium hover:text-purple-500 transition-colors"
      >
        Dashboard
      </Link>
      <button onClick={signOut} className="text-sm font-medium hover:text-purple-500 transition-colors">
        Sign Out
      </button>
    </div>
  )
}
