"use client"

import type React from "react"

import { Suspense, lazy } from "react"
import { Skeleton } from "@/components/ui/skeleton"

interface LazyComponentProps {
  children: React.ReactNode
  fallback?: React.ReactNode
  className?: string
}

export function LazyComponent({ children, fallback, className }: LazyComponentProps) {
  const defaultFallback = (
    <div className={className}>
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-3/4 mb-2" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  )

  return <Suspense fallback={fallback || defaultFallback}>{children}</Suspense>
}

// Lazy load heavy components
export const LazySimulationModal = lazy(() => import("@/components/dashboard/simulation-modal"))
export const LazyAchievementsTab = lazy(() => import("@/components/dashboard/achievements-tab"))
export const LazyProfileTab = lazy(() => import("@/components/dashboard/profile-tab"))
