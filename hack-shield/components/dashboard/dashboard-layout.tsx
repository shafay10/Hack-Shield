"use client"

import type { ReactNode } from "react"
import { Home, BookOpen, Award, User } from "lucide-react"

type TabType = "dashboard" | "challenges" | "achievements" | "profile"

interface DashboardLayoutProps {
  children: ReactNode
  activeTab: TabType
  onTabChange: (tab: TabType) => void
}

export function DashboardLayout({ children, activeTab, onTabChange }: DashboardLayoutProps) {
  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "challenges", label: "Challenges", icon: BookOpen },
    { id: "achievements", label: "Achievements", icon: Award },
    { id: "profile", label: "Profile", icon: User },
  ]

  return (
    <div className="flex h-screen overflow-hidden bg-gradient-to-b from-purple-900/40 via-purple-800/30 to-background">
      {/* Sidebar */}
      <div className="hidden md:flex w-64 flex-col bg-purple-950/50 border-r border-purple-500/20">
        <div className="p-4 border-b border-purple-500/20">
          <h1 className="text-xl font-bold text-white">Hack Shield</h1>
          <p className="text-xs text-purple-300">Security Training Platform</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id
            const Icon = tab.icon

            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id as TabType)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                  isActive ? "bg-purple-700/50 text-white" : "text-purple-300 hover:bg-purple-800/30 hover:text-white"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="p-4 border-t border-purple-500/20">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-purple-700 flex items-center justify-center">
              <span className="text-white text-xs font-bold">DA</span>
            </div>
            <div>
              <p className="text-sm font-medium text-white">Dua Anjum</p>
              <p className="text-xs text-purple-300">IT Department</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-10 bg-purple-950/90 border-t border-purple-500/20 md:hidden">
        <div className="flex justify-around">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id
            const Icon = tab.icon

            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id as TabType)}
                className={`flex flex-col items-center py-3 flex-1 ${isActive ? "text-white" : "text-purple-300"}`}
              >
                <Icon className="h-5 w-5" />
                <span className="text-xs mt-1">{tab.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-auto">{children}</div>
    </div>
  )
}
