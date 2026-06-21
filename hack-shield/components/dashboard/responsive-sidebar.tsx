"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Home, Target, Trophy, User, Menu, X, LogOut } from "lucide-react"

type TabType = "dashboard" | "challenges" | "achievements" | "profile"

interface ResponsiveSidebarProps {
  activeTab: TabType
  onTabChange: (tab: TabType) => void
  user: any
  onSignOut: () => void
}

export default function ResponsiveSidebar({ activeTab, onTabChange, user, onSignOut }: ResponsiveSidebarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
      if (window.innerWidth >= 768) {
        setIsOpen(false) // Close mobile menu on desktop
      }
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const sidebarItems = [
    { id: "dashboard" as TabType, label: "Dashboard", icon: Home },
    { id: "challenges" as TabType, label: "Challenges", icon: Target },
    { id: "achievements" as TabType, label: "Achievements", icon: Trophy },
    { id: "profile" as TabType, label: "Profile", icon: User },
  ]

  const handleTabChange = (tab: TabType) => {
    onTabChange(tab)
    if (isMobile) {
      setIsOpen(false)
    }
  }

  return (
    <>
      {/* Mobile Menu Button */}
      {isMobile && (
        <Button
          onClick={() => setIsOpen(true)}
          variant="ghost"
          size="icon"
          className="fixed top-4 left-4 z-50 md:hidden bg-purple-800/80 backdrop-blur-sm text-white"
        >
          <Menu className="h-5 w-5" />
        </Button>
      )}

      {/* Overlay */}
      {isMobile && isOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={() => setIsOpen(false)} />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          "bg-purple-900/50 backdrop-blur-sm border-r border-purple-500/20 flex flex-col transition-transform duration-300",
          isMobile
            ? cn("fixed inset-y-0 left-0 z-50 w-64", isOpen ? "translate-x-0" : "-translate-x-full")
            : "w-64 relative",
        )}
      >
        {/* Header */}
        <div className="p-6 border-b border-purple-500/20">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-white">Hack Shield</h1>
              <p className="text-sm text-purple-200">Security Training Platform</p>
            </div>
            {isMobile && (
              <Button onClick={() => setIsOpen(false)} variant="ghost" size="icon" className="text-white">
                <X className="h-5 w-5" />
              </Button>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleTabChange(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors",
                activeTab === item.id
                  ? "bg-purple-600 text-white"
                  : "text-purple-200 hover:bg-purple-800/50 hover:text-white",
              )}
            >
              <item.icon className="h-5 w-5 flex-shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-purple-500/20">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-sm">{user?.avatar || user?.name?.charAt(0) || "U"}</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-white font-medium text-sm truncate">{user?.name || "User"}</p>
              <p className="text-purple-200 text-xs truncate">{user?.department || "Department"}</p>
            </div>
          </div>
          <Button
            onClick={onSignOut}
            variant="outline"
            size="sm"
            className="w-full border-purple-500 text-purple-200 hover:bg-purple-800"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </div>
    </>
  )
}
