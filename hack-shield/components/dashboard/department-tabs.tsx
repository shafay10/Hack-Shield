"use client"

import type React from "react"

import type { Department } from "@/types/dashboard"
import { cn } from "@/lib/utils"
import { Users, Shield, BarChart, Target } from "lucide-react"

interface DepartmentTabsProps {
  selectedDepartment: Department
  onSelectDepartment: (department: Department) => void
}

export function DepartmentTabs({ selectedDepartment, onSelectDepartment }: DepartmentTabsProps) {
  const departments: { name: Department; icon: React.ElementType; color: string }[] = [
    { name: "HR", icon: Users, color: "bg-pink-600" },
    { name: "IT", icon: Shield, color: "bg-purple-600" },
    { name: "Finance", icon: BarChart, color: "bg-green-600" },
    { name: "Marketing", icon: Target, color: "bg-yellow-600" },
  ]

  return (
    <div className="mb-6">
      <h2 className="text-2xl font-bold text-white mb-4">Security Challenges</h2>
      <div className="flex flex-wrap gap-2">
        {departments.map((dept) => (
          <button
            key={dept.name}
            onClick={() => onSelectDepartment(dept.name)}
            className={cn(
              "flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors",
              selectedDepartment === dept.name
                ? `${dept.color} text-white`
                : "bg-purple-900/30 text-purple-200 hover:bg-purple-800",
            )}
          >
            <dept.icon className="h-4 w-4" />
            {dept.name}
          </button>
        ))}
      </div>
    </div>
  )
}
