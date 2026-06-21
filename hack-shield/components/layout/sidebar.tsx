"use client"

import { useAuth } from "@/contexts/auth-context"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { Home, Target, Trophy, BookOpen, Settings, LogOut, Users, BarChart, ShieldAlert } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

export function AppSidebar() {
  const { user, signOut, isLoading } = useAuth()
  const pathname = usePathname()

  if (isLoading) {
    return null
  }

  if (!user) {
    return null
  }

  // Calculate level progress (mock data)
  const level = 5
  const xp = 1250
  const nextLevelXp = level * 100 + 100
  const currentLevelXp = level * 100
  const levelProgress = ((xp - currentLevelXp) / (nextLevelXp - currentLevelXp)) * 100

  const isAdmin = user.role === "admin"
  const isEmployee = user.role === "employee"

  const navItems = [
    {
      title: "Home",
      href: "/",
      icon: Home,
      isActive: pathname === "/",
    },
    ...(isEmployee
      ? [
          {
            title: "Dashboard",
            href: "/employee-dashboard",
            icon: Target,
            isActive: pathname === "/employee-dashboard",
          },
          {
            title: "Challenges",
            href: "/employee-dashboard?tab=challenges",
            icon: Target,
            isActive: pathname.includes("challenges"),
          },
          {
            title: "Training",
            href: "/training",
            icon: BookOpen,
            isActive: pathname === "/training",
          },
          {
            title: "Achievements",
            href: "/employee-dashboard?tab=achievements",
            icon: Trophy,
            isActive: pathname.includes("achievements"),
          },
        ]
      : []),
    ...(isAdmin
      ? [
          {
            title: "Admin Dashboard",
            href: "/admin-dashboard",
            icon: Target,
            isActive: pathname === "/admin-dashboard",
          },
          {
            title: "Employees",
            href: "/admin-dashboard/employees",
            icon: Users,
            isActive: pathname.includes("employees"),
          },
          {
            title: "Analytics",
            href: "/admin-dashboard/analytics",
            icon: BarChart,
            isActive: pathname.includes("analytics"),
          },
        ]
      : []),
    {
      title: "Settings",
      href: "/settings",
      icon: Settings,
      isActive: pathname === "/settings",
    },
    {
      title: "Security Training",
      href: "/security-training",
      icon: ShieldAlert,
    },
  ]

  return (
    <Sidebar variant="inset" collapsible="icon" className="border-r border-purple-500/20 bg-[#2a2646]">
      <SidebarHeader className="py-4">
        <div className="flex items-center gap-2 px-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-purple-500">
            <img src="/images/hack-shield-logo.png" alt="Hack Shield Logo" className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold text-white">Hack Shield</span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                isActive={item.isActive}
                tooltip={item.title}
                className="text-purple-100 hover:bg-purple-800 hover:text-white data-[active=true]:bg-purple-700 data-[active=true]:text-white"
              >
                <Link href={item.href}>
                  <item.icon className="h-5 w-5" />
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <div className="space-y-4">
          {user && (
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user.avatar_url || "/placeholder.svg"} />
                  <AvatarFallback className="bg-purple-500 text-white">
                    {user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-white">{user.name}</span>
                  <span className="text-xs text-purple-200">{user.role}</span>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs text-purple-200">
                  <span>Level {level}</span>
                  <span>{xp} XP</span>
                </div>
                <Progress value={levelProgress} className="h-1 bg-purple-900/40" />
              </div>
            </div>
          )}

          <Button
            variant="outline"
            size="sm"
            className="w-full border-purple-500 text-white hover:bg-purple-800"
            onClick={() => signOut()}
          >
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
