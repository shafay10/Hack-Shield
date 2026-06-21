"use client"
import { Shield, Users } from "lucide-react"
import { cn } from "@/lib/utils"

type Role = "admin" | "employee"

interface RoleSelectorProps {
  selectedRole: Role | null
  onRoleChange: (role: Role) => void
}

export function RoleSelector({ selectedRole, onRoleChange }: RoleSelectorProps) {
  return (
    <div className="grid grid-cols-2 gap-4 mb-6">
      <button
        type="button"
        onClick={() => onRoleChange("admin")}
        className={cn(
          "flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all",
          selectedRole === "admin"
            ? "border-purple-500 bg-purple-50 dark:bg-purple-900/20"
            : "border-gray-200 hover:border-purple-200 dark:border-gray-800 dark:hover:border-purple-900/50",
        )}
      >
        <Shield className={cn("h-8 w-8 mb-2", selectedRole === "admin" ? "text-purple-500" : "text-gray-500")} />
        <span
          className={cn(
            "font-medium",
            selectedRole === "admin" ? "text-purple-700 dark:text-purple-300" : "text-gray-700 dark:text-gray-300",
          )}
        >
          Organization Admin
        </span>
      </button>
      <button
        type="button"
        onClick={() => onRoleChange("employee")}
        className={cn(
          "flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all",
          selectedRole === "employee"
            ? "border-purple-500 bg-purple-50 dark:bg-purple-900/20"
            : "border-gray-200 hover:border-purple-200 dark:border-gray-800 dark:hover:border-purple-900/50",
        )}
      >
        <Users className={cn("h-8 w-8 mb-2", selectedRole === "employee" ? "text-purple-500" : "text-gray-500")} />
        <span
          className={cn(
            "font-medium",
            selectedRole === "employee" ? "text-purple-700 dark:text-purple-300" : "text-gray-700 dark:text-gray-300",
          )}
        >
          Employee
        </span>
      </button>
    </div>
  )
}
