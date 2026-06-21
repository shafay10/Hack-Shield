"use client"

import type React from "react"

import { useAuth } from "@/contexts/auth-context"
import { AppSidebar } from "./sidebar"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"

interface AppLayoutProps {
  children: React.ReactNode
  className?: string
}

export function AppLayout({ children, className }: AppLayoutProps) {
  const { user, isLoading } = useAuth()

  // If loading or no user, just render children without sidebar
  if (isLoading || !user) {
    return <>{children}</>
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen purple-gradient">
        <AppSidebar />
        <SidebarInset className={cn("bg-transparent", className)}>
          <header className="flex h-16 items-center gap-2 border-b border-purple-500/20 px-4 bg-purple-900/20 backdrop-blur-sm">
            <SidebarTrigger className="-ml-1 text-white" />
            <div className="flex items-center gap-2">
              <img src="/images/hack-shield-logo.png" alt="Hack Shield Logo" className="h-5 w-5" />
              <h1 className="text-lg font-bold text-white">Hack Shield</h1>
            </div>
          </header>
          <main className="flex-1">{children}</main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
