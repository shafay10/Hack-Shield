"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, BarChart3, FileText, Download, Eye, Copy, Trash2, EyeOff, LogOut } from "lucide-react"
import { useRouter } from "next/navigation"
import { AddEmployeeModal } from "@/components/admin/add-employee-modal"
import { mockEmployees } from "@/data/user"
import { useAuth } from "@/contexts/auth-context"

export default function AdminDashboard() {
  const router = useRouter()
  const { signOut } = useAuth()
  const [employees, setEmployees] = useState(mockEmployees)
  const [showPasswords, setShowPasswords] = useState<Record<string, boolean>>({})

  // Load employees from localStorage on component mount
  useEffect(() => {
    const storedEmployees = localStorage.getItem("employees")
    if (storedEmployees) {
      const parsedEmployees = JSON.parse(storedEmployees)
      // Merge with mock employees, avoiding duplicates
      const allEmployees = [...mockEmployees]
      parsedEmployees.forEach((emp: any) => {
        if (!allEmployees.find((e) => e.id === emp.id)) {
          allEmployees.push(emp)
        }
      })
      setEmployees(allEmployees)
    }
  }, [])

  const handleEmployeeAdded = (newEmployee: any) => {
    setEmployees((prev) => [...prev, newEmployee])

    // Also update the leaderboard users in localStorage
    const existingLeaderboard = JSON.parse(localStorage.getItem("leaderboardUsers") || "[]")
    const leaderboardEntry = {
      id: newEmployee.id,
      name: newEmployee.name,
      department: newEmployee.department,
      level: newEmployee.level,
      xp: newEmployee.xp,
      avatar: newEmployee.avatar,
    }
    const updatedLeaderboard = [...existingLeaderboard, leaderboardEntry]
    localStorage.setItem("leaderboardUsers", JSON.stringify(updatedLeaderboard))
  }

  const togglePasswordVisibility = (id: string) => {
    setShowPasswords((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const deleteEmployee = (id: string) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id))

    // Remove from localStorage
    const storedEmployees = JSON.parse(localStorage.getItem("employees") || "[]")
    const updatedStored = storedEmployees.filter((emp: any) => emp.id !== id)
    localStorage.setItem("employees", JSON.stringify(updatedStored))

    // Remove from leaderboard
    const storedLeaderboard = JSON.parse(localStorage.getItem("leaderboardUsers") || "[]")
    const updatedLeaderboard = storedLeaderboard.filter((emp: any) => emp.id !== id)
    localStorage.setItem("leaderboardUsers", JSON.stringify(updatedLeaderboard))
  }

  const viewEmployeeDashboard = () => {
    // Set a mock employee session to view the employee dashboard
    const mockEmployee = {
      id: "demo-employee",
      name: "Demo Employee",
      username: "demo.employee",
      department: "IT",
      level: 1,
      xp: 150,
      avatar: "DE",
      isAdmin: false,
    }

    // Store in localStorage so employee dashboard can access it
    localStorage.setItem("hackshield_user", JSON.stringify(mockEmployee))

    // Navigate to employee dashboard
    router.push("/employee-dashboard")
  }

  const handleLogout = () => {
    signOut()
    router.push("/signin")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-violet-900">
      {/* Header */}
      <header className="bg-purple-900/50 backdrop-blur-sm border-b border-purple-500/20">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">🛡️</span>
                </div>
                <span className="text-white font-bold text-xl">Hack Shield</span>
              </div>
              <nav className="flex items-center gap-6">
                <span className="text-white font-medium">Dashboard</span>
                <button
                  onClick={viewEmployeeDashboard}
                  className="text-purple-300 hover:text-white cursor-pointer transition-colors"
                >
                  Employee View
                </button>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" className="text-purple-300 hover:text-white" onClick={viewEmployeeDashboard}>
                <Users className="w-4 h-4 mr-2" />
                Employee View
              </Button>
              <Button variant="ghost" className="text-purple-300 hover:text-white" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
              <div className="text-white">Admin ▼</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        {/* Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Organization Admin Dashboard</h1>
          <p className="text-purple-200">Manage your organization's cybersecurity training platform</p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="employee-management" className="mb-8">
          <TabsList className="bg-transparent border-b border-purple-500/30 rounded-none h-auto p-0">
            <TabsTrigger
              value="employee-management"
              className="bg-purple-600 text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white rounded-lg px-4 py-2 mr-2"
            >
              <Users className="w-4 h-4 mr-2" />
              Employee Management
            </TabsTrigger>
            <TabsTrigger
              value="security-analytics"
              className="bg-transparent text-purple-300 data-[state=active]:bg-purple-600 data-[state=active]:text-white rounded-lg px-4 py-2 mr-2"
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Security Analytics
            </TabsTrigger>
            <TabsTrigger
              value="performance-reports"
              className="bg-transparent text-purple-300 data-[state=active]:bg-purple-600 data-[state=active]:text-white rounded-lg px-4 py-2"
            >
              <FileText className="w-4 h-4 mr-2" />
              Performance Reports
            </TabsTrigger>
          </TabsList>

          <TabsContent value="employee-management" className="mt-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="bg-purple-800/30 border-purple-500/30">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white text-lg">Total Employees</CardTitle>
                  <p className="text-purple-300 text-sm">Number of employees added to the platform</p>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-white">{employees.length}</div>
                </CardContent>
              </Card>

              <Card className="bg-purple-800/30 border-purple-500/30">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white text-lg">Departments</CardTitle>
                  <p className="text-purple-300 text-sm">Active departments in the system</p>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-white">4</div>
                  <p className="text-purple-300 text-sm mt-2">HR, IT, Finance, Marketing</p>
                </CardContent>
              </Card>

              <Card className="bg-purple-800/30 border-purple-500/30">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white text-lg">Platform Status</CardTitle>
                  <p className="text-purple-300 text-sm">Current system status</p>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-white font-medium">Active</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mb-8">
              <AddEmployeeModal onEmployeeAdded={handleEmployeeAdded} />
              <Button variant="outline" className="border-purple-500/30 text-purple-300 hover:bg-purple-800/30">
                <Download className="w-4 h-4 mr-2" />
                Export Employees
              </Button>
              <Button
                variant="outline"
                className="border-purple-500/30 text-purple-300 hover:bg-purple-800/30 ml-auto"
                onClick={viewEmployeeDashboard}
              >
                <Eye className="w-4 h-4 mr-2" />
                View Employee Dashboard
              </Button>
            </div>

            {/* Employee Directory */}
            <Card className="bg-purple-800/30 border-purple-500/30">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-white text-xl">Employee Directory</CardTitle>
                  <p className="text-purple-300 text-sm">Manage employee accounts and credentials</p>
                </div>
                <AddEmployeeModal onEmployeeAdded={handleEmployeeAdded} />
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-purple-500/30">
                        <th className="text-left py-4 px-4 text-purple-200 font-medium">Name</th>
                        <th className="text-left py-4 px-4 text-purple-200 font-medium">Department</th>
                        <th className="text-left py-4 px-4 text-purple-200 font-medium">Username</th>
                        <th className="text-left py-4 px-4 text-purple-200 font-medium">Password</th>
                        <th className="text-right py-4 px-4 text-purple-200 font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {employees.map((employee) => (
                        <tr key={employee.id} className="border-b border-purple-500/10 hover:bg-purple-800/20">
                          <td className="py-4 px-4 text-white">{employee.name}</td>
                          <td className="py-4 px-4 text-purple-300">{employee.department}</td>
                          <td className="py-4 px-4 text-purple-300">{employee.username}</td>
                          <td className="py-4 px-4 text-purple-300">
                            <div className="flex items-center gap-2">
                              <span>{showPasswords[employee.id] ? employee.password : "••••••••"}</span>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0 text-purple-400 hover:text-white"
                                onClick={() => togglePasswordVisibility(employee.id)}
                              >
                                {showPasswords[employee.id] ? (
                                  <EyeOff className="h-3 w-3" />
                                ) : (
                                  <Eye className="h-3 w-3" />
                                )}
                              </Button>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 w-8 p-0 text-purple-400 hover:text-white"
                                onClick={() => copyToClipboard(employee.username)}
                              >
                                <Copy className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 w-8 p-0 text-red-400 hover:text-red-300"
                                onClick={() => deleteEmployee(employee.id)}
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
          </TabsContent>

          <TabsContent value="security-analytics" className="mt-8">
            <Card className="bg-purple-800/30 border-purple-500/30">
              <CardHeader>
                <CardTitle className="text-white">Security Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-purple-300">Security analytics content will be displayed here.</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance-reports" className="mt-8">
            <Card className="bg-purple-800/30 border-purple-500/30">
              <CardHeader>
                <CardTitle className="text-white">Performance Reports</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-purple-300">Performance reports content will be displayed here.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
