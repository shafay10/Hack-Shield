"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Copy, Trash2 } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"
import { getAllEmployees, deleteEmployee } from "@/lib/employee-service"

type Employee = {
  id: string
  full_name: string
  username: string
  department: string
  is_admin: boolean
  progress: {
    xp: number
    level: number
    correct_answers: number
  }
  badgeCount: number
  completedQuestionCount: number
}

export function EmployeeList({ refreshTrigger }: { refreshTrigger: number }) {
  const { toast } = useToast()
  const [employees, setEmployees] = useState<Employee[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showPasswords, setShowPasswords] = useState<Record<string, boolean>>({})

  useEffect(() => {
    const fetchEmployees = async () => {
      setIsLoading(true)
      try {
        const data = await getAllEmployees()
        // Filter out admin users
        const filteredEmployees = data.filter((emp) => !emp.is_admin)
        setEmployees(filteredEmployees)
      } catch (error) {
        console.error("Error fetching employees:", error)
        toast({
          title: "Error",
          description: "Failed to load employees",
          variant: "destructive",
        })
      } finally {
        setIsLoading(false)
      }
    }

    fetchEmployees()
  }, [refreshTrigger, toast])

  const handleDeleteEmployee = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete ${name}?`)) {
      return
    }

    try {
      await deleteEmployee(id)
      setEmployees(employees.filter((emp) => emp.id !== id))
      toast({
        title: "Employee deleted",
        description: `${name} has been removed from the system.`,
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete employee",
        variant: "destructive",
      })
    }
  }

  const copyCredentials = (username: string) => {
    navigator.clipboard.writeText(`Username: ${username}`)
    toast({
      title: "Username copied",
      description: "Employee username has been copied to clipboard.",
    })
  }

  if (isLoading) {
    return (
      <Card className="bg-purple-900/30 border-purple-500/30 text-purple-50">
        <CardHeader>
          <CardTitle>Employee Directory</CardTitle>
          <CardDescription className="text-purple-200">Loading employees...</CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center py-8">
          <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-purple-500"></div>
        </CardContent>
      </Card>
    )
  }

  if (employees.length === 0) {
    return (
      <Card className="bg-purple-900/30 border-purple-500/30 text-purple-50">
        <CardHeader>
          <CardTitle>Employee Directory</CardTitle>
          <CardDescription className="text-purple-200">No employees found</CardDescription>
        </CardHeader>
        <CardContent className="text-center py-8">
          <p className="text-purple-200 mb-4">Add your first employee using the form above</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-purple-900/30 border-purple-500/30 text-purple-50">
      <CardHeader>
        <CardTitle>Employee Directory</CardTitle>
        <CardDescription className="text-purple-200">Manage employee accounts and credentials</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-purple-500/30">
                <th className="text-left py-3 px-4">Name</th>
                <th className="text-left py-3 px-4">Department</th>
                <th className="text-left py-3 px-4">Username</th>
                <th className="text-left py-3 px-4">Progress</th>
                <th className="text-right py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id} className="border-b border-purple-500/10 hover:bg-purple-900/40">
                  <td className="py-3 px-4">{employee.full_name}</td>
                  <td className="py-3 px-4">{employee.department}</td>
                  <td className="py-3 px-4">{employee.username}</td>
                  <td className="py-3 px-4">
                    <div className="flex flex-col">
                      <span className="text-sm">Level {employee.progress.level}</span>
                      <span className="text-xs text-purple-300">{employee.progress.xp} XP</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => copyCredentials(employee.username)}
                        className="h-8 w-8 p-0"
                        title="Copy username"
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteEmployee(employee.id, employee.full_name)}
                        className="h-8 w-8 p-0 text-red-400 hover:text-red-300"
                        title="Delete employee"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
