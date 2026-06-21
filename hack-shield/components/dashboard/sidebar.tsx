"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { LayoutDashboard, Shield, Award, User, Menu, X, LogOut } from "lucide-react"

type TabType = "dashboard" | "challenges" | "achievements" | "profile"

interface SidebarProps {
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
  activeTab: TabType
  onTabChange: (tab: TabType) => void
}

export function Sidebar({ isOpen, setIsOpen, activeTab, onTabChange }: SidebarProps) {
  const toggleSidebar = () => {
    setIsOpen(!isOpen)
  }

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && <div className="fixed inset-0 z-20 bg-black/50 md:hidden" onClick={() => setIsOpen(false)} />}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-30 flex w-64 flex-col bg-background/10 backdrop-blur-md transition-transform duration-300 md:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
          !isOpen && "md:w-20",
        )}
      >
        {/* Sidebar Header */}
        <div className="flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary" />
            {isOpen && <span className="font-bold">HackShield</span>}
          </div>
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsOpen(false)}>
            <X className="h-5 w-5" />
            <span className="sr-only">Close sidebar</span>
          </Button>
        </div>

        {/* Sidebar Content */}
        <nav className="flex-1 space-y-1 px-2 py-4">
          <Button
            variant={activeTab === "dashboard" ? "secondary" : "ghost"}
            className={cn("w-full justify-start", !isOpen && "justify-center px-0")}
            onClick={() => onTabChange("dashboard")}
          >
            <LayoutDashboard className="mr-2 h-5 w-5" />
            {isOpen && <span>Dashboard</span>}
          </Button>

          <Button
            variant={activeTab === "challenges" ? "secondary" : "ghost"}
            className={cn("w-full justify-start", !isOpen && "justify-center px-0")}
            onClick={() => onTabChange("challenges")}
          >
            <Shield className="mr-2 h-5 w-5" />
            {isOpen && <span>Challenges</span>}
          </Button>

          <Button
            variant={activeTab === "achievements" ? "secondary" : "ghost"}
            className={cn("w-full justify-start", !isOpen && "justify-center px-0")}
            onClick={() => onTabChange("achievements")}
          >
            <Award className="mr-2 h-5 w-5" />
            {isOpen && <span>Achievements</span>}
          </Button>

          <Button
            variant={activeTab === "profile" ? "secondary" : "ghost"}
            className={cn("w-full justify-start", !isOpen && "justify-center px-0")}
            onClick={() => onTabChange("profile")}
          >
            <User className="mr-2 h-5 w-5" />
            {isOpen && <span>Profile</span>}
          </Button>
        </nav>

        {/* Sidebar Footer */}
        <div className="border-t border-border/50 p-2">
          <Button variant="ghost" className={cn("w-full justify-start", !isOpen && "justify-center px-0")}>
            <LogOut className="mr-2 h-5 w-5" />
            {isOpen && <span>Sign Out</span>}
          </Button>
        </div>

        {/* Toggle Button (Desktop Only) */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute -right-4 top-20 hidden rounded-full border bg-background md:flex"
          onClick={toggleSidebar}
        >
          <Menu className="h-4 w-4" />
          <span className="sr-only">Toggle sidebar</span>
        </Button>
      </aside>
    </>
  )
}
