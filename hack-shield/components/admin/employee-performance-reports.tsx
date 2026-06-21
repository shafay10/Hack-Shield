"use client"

import { useState } from "react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  Calendar,
  BarChart2,
  Download,
} from "lucide-react"

// Mock data for employee performance
const employees = [
  {
    id: "1",
    name: "Dua Anjum",
    department: "HR",
    avatar: "/placeholder.svg?height=40&width=40",
    completionRate: 68,
    quizScore: 72,
    timeSpent: 12.5, // hours
    improvement: 15, // percentage
    lastActive: "2 days ago",
    riskLevel: "Medium",
    strengths: ["Password Security", "Physical Security"],
    weaknesses: ["Phishing Awareness", "Social Engineering"],
    trainingHistory: [
      { month: "Jan", score: 45 },
      { month: "Feb", score: 52 },
      { month: "Mar", score: 58 },
      { month: "Apr", score: 63 },
      { month: "May", score: 67 },
      { month: "Jun", score: 72 },
    ],
    securityCategories: [
      { name: "Phishing Awareness", score: 65, average: 72 },
      { name: "Password Security", score: 85, average: 68 },
      { name: "Data Protection", score: 70, average: 75 },
      { name: "Physical Security", score: 80, average: 70 },
      { name: "Social Engineering", score: 60, average: 65 },
    ],
    completedModules: 7,
    totalModules: 12,
    badges: 3,
    streak: 5,
  },
  {
    id: "2",
    name: "Muhammad Shafay",
    department: "IT",
    avatar: "/placeholder.svg?height=40&width=40",
    completionRate: 92,
    quizScore: 89,
    timeSpent: 18.2, // hours
    improvement: 8, // percentage
    lastActive: "Today",
    riskLevel: "Low",
    strengths: ["Phishing Awareness", "Data Protection", "Password Security"],
    weaknesses: [],
    trainingHistory: [
      { month: "Jan", score: 75 },
      { month: "Feb", score: 78 },
      { month: "Mar", score: 80 },
      { month: "Apr", score: 83 },
      { month: "May", score: 86 },
      { month: "Jun", score: 89 },
    ],
    securityCategories: [
      { name: "Phishing Awareness", score: 90, average: 72 },
      { name: "Password Security", score: 95, average: 68 },
      { name: "Data Protection", score: 85, average: 75 },
      { name: "Physical Security", score: 88, average: 70 },
      { name: "Social Engineering", score: 87, average: 65 },
    ],
    completedModules: 11,
    totalModules: 12,
    badges: 8,
    streak: 14,
  },
  {
    id: "3",
    name: "Tehreem Abid",
    department: "Finance",
    avatar: "/placeholder.svg?height=40&width=40",
    completionRate: 75,
    quizScore: 68,
    timeSpent: 10.8, // hours
    improvement: 12, // percentage
    lastActive: "Yesterday",
    riskLevel: "Medium",
    strengths: ["Data Protection"],
    weaknesses: ["Password Security", "Social Engineering"],
    trainingHistory: [
      { month: "Jan", score: 40 },
      { month: "Feb", score: 45 },
      { month: "Mar", score: 52 },
      { month: "Apr", score: 58 },
      { month: "May", score: 63 },
      { month: "Jun", score: 68 },
    ],
    securityCategories: [
      { name: "Phishing Awareness", score: 75, average: 72 },
      { name: "Password Security", score: 60, average: 68 },
      { name: "Data Protection", score: 80, average: 75 },
      { name: "Physical Security", score: 65, average: 70 },
      { name: "Social Engineering", score: 60, average: 65 },
    ],
    completedModules: 9,
    totalModules: 12,
    badges: 4,
    streak: 3,
  },
]

// Department averages
const departmentAverages = [
  { department: "HR", completionRate: 65, quizScore: 70, timeSpent: 11.2 },
  { department: "IT", completionRate: 88, quizScore: 85, timeSpent: 16.5 },
  { department: "Finance", completionRate: 72, quizScore: 68, timeSpent: 12.8 },
  { department: "Marketing", completionRate: 60, quizScore: 62, timeSpent: 9.5 },
]

// Training modules completion data
const trainingModules = [
  { name: "Security Basics", completion: 92 },
  { name: "Password Management", completion: 85 },
  { name: "Phishing Prevention", completion: 78 },
  { name: "Data Protection", completion: 72 },
  { name: "Social Engineering", completion: 65 },
  { name: "Mobile Security", completion: 58 },
  { name: "Remote Work Security", completion: 52 },
]

// Risk distribution data
const riskDistribution = [
  { name: "High Risk", value: 15, color: "#ef4444" },
  { name: "Medium Risk", value: 35, color: "#f59e0b" },
  { name: "Low Risk", value: 50, color: "#10b981" },
]

// Department comparison data
const departmentComparison = [
  { department: "HR", score: 70 },
  { department: "IT", score: 85 },
  { department: "Finance", score: 68 },
  { department: "Marketing", score: 62 },
]

export function EmployeePerformanceReports() {
  const [selectedEmployee, setSelectedEmployee] = useState(employees[0].id)
  const [selectedDepartment, setSelectedDepartment] = useState("All")
  const [reportView, setReportView] = useState("overview")

  // Get the selected employee data
  const employeeData = employees.find((emp) => emp.id === selectedEmployee) || employees[0]

  // Filter employees by department if needed
  const filteredEmployees =
    selectedDepartment === "All" ? employees : employees.filter((emp) => emp.department === selectedDepartment)

  // Get department average for the selected employee
  const deptAverage =
    departmentAverages.find((dept) => dept.department === employeeData.department) || departmentAverages[0]

  // Generate PDF report (mock function)
  const generatePdfReport = () => {
    alert("This would generate a PDF report in a real application.")
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-white">Employee Performance Reports</h2>

        <div className="flex flex-wrap gap-3">
          <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
            <SelectTrigger className="w-[180px] bg-purple-900/30 border-purple-500/30 text-white">
              <SelectValue placeholder="Select department" />
            </SelectTrigger>
            <SelectContent className="bg-gray-900 border-purple-500/30">
              <SelectItem value="All">All Departments</SelectItem>
              <SelectItem value="HR">HR</SelectItem>
              <SelectItem value="IT">IT</SelectItem>
              <SelectItem value="Finance">Finance</SelectItem>
              <SelectItem value="Marketing">Marketing</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" className="border-purple-500/30 text-purple-200" onClick={generatePdfReport}>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      <Tabs value={reportView} onValueChange={setReportView} className="space-y-4">
        <TabsList className="bg-purple-900/30 border border-purple-500/30">
          <TabsTrigger value="overview" className="data-[state=active]:bg-purple-700">
            Overview
          </TabsTrigger>
          <TabsTrigger value="individual" className="data-[state=active]:bg-purple-700">
            Individual Reports
          </TabsTrigger>
          <TabsTrigger value="comparison" className="data-[state=active]:bg-purple-700">
            Department Comparison
          </TabsTrigger>
          <TabsTrigger value="modules" className="data-[state=active]:bg-purple-700">
            Training Modules
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-purple-900/30 border-purple-500/30 text-purple-50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Average Completion Rate</CardTitle>
                <CardDescription className="text-purple-200">Across all departments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold mb-2">
                  {Math.round(
                    departmentAverages.reduce((acc, dept) => acc + dept.completionRate, 0) / departmentAverages.length,
                  )}
                  %
                </div>
                <Progress
                  value={Math.round(
                    departmentAverages.reduce((acc, dept) => acc + dept.completionRate, 0) / departmentAverages.length,
                  )}
                  className="h-2 bg-purple-900"
                />
              </CardContent>
            </Card>

            <Card className="bg-purple-900/30 border-purple-500/30 text-purple-50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Average Quiz Score</CardTitle>
                <CardDescription className="text-purple-200">Across all departments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold mb-2">
                  {Math.round(
                    departmentAverages.reduce((acc, dept) => acc + dept.quizScore, 0) / departmentAverages.length,
                  )}
                  %
                </div>
                <Progress
                  value={Math.round(
                    departmentAverages.reduce((acc, dept) => acc + dept.quizScore, 0) / departmentAverages.length,
                  )}
                  className="h-2 bg-purple-900"
                />
              </CardContent>
            </Card>

            <Card className="bg-purple-900/30 border-purple-500/30 text-purple-50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Risk Distribution</CardTitle>
                <CardDescription className="text-purple-200">Employee security risk levels</CardDescription>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="h-[150px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={riskDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={60}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {riskDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value) => [`${value}%`, "Employees"]}
                        contentStyle={{ backgroundColor: "#1e1b4b", borderColor: "#6d28d9", color: "#fff" }}
                      />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Department Comparison Chart */}
          <Card className="bg-purple-900/30 border-purple-500/30 text-purple-50">
            <CardHeader>
              <CardTitle>Department Performance Comparison</CardTitle>
              <CardDescription className="text-purple-200">
                Average security awareness scores by department
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={departmentComparison} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                    <XAxis dataKey="department" stroke="#aaa" />
                    <YAxis stroke="#aaa" domain={[0, 100]} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1e1b4b", borderColor: "#6d28d9", color: "#fff" }}
                      formatter={(value) => [`${value}%`, "Score"]}
                    />
                    <Bar dataKey="score" name="Security Score" fill="#8884d8" radius={[4, 4, 0, 0]} barSize={60} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Training Modules Completion */}
          <Card className="bg-purple-900/30 border-purple-500/30 text-purple-50">
            <CardHeader>
              <CardTitle>Training Modules Completion</CardTitle>
              <CardDescription className="text-purple-200">Completion rates for each training module</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {trainingModules.map((module) => (
                  <div key={module.name} className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-purple-200">{module.name}</span>
                      <span className="text-sm font-medium text-purple-200">{module.completion}%</span>
                    </div>
                    <Progress value={module.completion} className="h-2 bg-purple-900" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Individual Reports Tab */}
        <TabsContent value="individual" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Employee Selection Sidebar */}
            <Card className="bg-purple-900/30 border-purple-500/30 text-purple-50 md:col-span-1">
              <CardHeader>
                <CardTitle className="text-lg">Employees</CardTitle>
                <CardDescription className="text-purple-200">Select an employee to view details</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-purple-500/20">
                  {filteredEmployees.map((employee) => (
                    <button
                      key={employee.id}
                      className={`w-full flex items-center gap-3 p-4 text-left hover:bg-purple-800/30 transition-colors ${
                        selectedEmployee === employee.id ? "bg-purple-800/50" : ""
                      }`}
                      onClick={() => setSelectedEmployee(employee.id)}
                    >
                      <div className="w-10 h-10 rounded-full overflow-hidden bg-purple-800/50">
                        <img
                          src={employee.avatar || "/placeholder.svg"}
                          alt={employee.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-medium">{employee.name}</div>
                        <div className="text-sm text-purple-300">{employee.department}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Employee Details */}
            <div className="md:col-span-3 space-y-6">
              {/* Employee Summary */}
              <Card className="bg-purple-900/30 border-purple-500/30 text-purple-50">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full overflow-hidden bg-purple-800/50">
                        <img
                          src={employeeData.avatar || "/placeholder.svg"}
                          alt={employeeData.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <CardTitle>{employeeData.name}</CardTitle>
                        <CardDescription className="text-purple-200">
                          {employeeData.department} • Last active: {employeeData.lastActive}
                        </CardDescription>
                      </div>
                    </div>
                    <Badge
                      className={`
                        ${employeeData.riskLevel === "Low" ? "bg-green-500/20 text-green-300" : ""}
                        ${employeeData.riskLevel === "Medium" ? "bg-yellow-500/20 text-yellow-300" : ""}
                        ${employeeData.riskLevel === "High" ? "bg-red-500/20 text-red-300" : ""}
                      `}
                    >
                      {employeeData.riskLevel} Risk
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="space-y-2">
                      <div className="text-sm text-purple-300">Completion Rate</div>
                      <div className="text-2xl font-bold">{employeeData.completionRate}%</div>
                      <Progress value={employeeData.completionRate} className="h-2 bg-purple-900" />
                      <div className="text-xs text-purple-300 flex items-center">
                        {employeeData.completionRate > deptAverage.completionRate ? (
                          <>
                            <TrendingUp className="h-3 w-3 text-green-400 mr-1" />
                            <span className="text-green-400">
                              {employeeData.completionRate - deptAverage.completionRate}% above dept. average
                            </span>
                          </>
                        ) : (
                          <>
                            <TrendingDown className="h-3 w-3 text-red-400 mr-1" />
                            <span className="text-red-400">
                              {deptAverage.completionRate - employeeData.completionRate}% below dept. average
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="text-sm text-purple-300">Quiz Score</div>
                      <div className="text-2xl font-bold">{employeeData.quizScore}%</div>
                      <Progress value={employeeData.quizScore} className="h-2 bg-purple-900" />
                      <div className="text-xs text-purple-300 flex items-center">
                        {employeeData.quizScore > deptAverage.quizScore ? (
                          <>
                            <TrendingUp className="h-3 w-3 text-green-400 mr-1" />
                            <span className="text-green-400">
                              {employeeData.quizScore - deptAverage.quizScore}% above dept. average
                            </span>
                          </>
                        ) : (
                          <>
                            <TrendingDown className="h-3 w-3 text-red-400 mr-1" />
                            <span className="text-red-400">
                              {deptAverage.quizScore - employeeData.quizScore}% below dept. average
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="text-sm text-purple-300">Time Spent</div>
                      <div className="text-2xl font-bold">{employeeData.timeSpent} hrs</div>
                      <Progress value={(employeeData.timeSpent / 20) * 100} className="h-2 bg-purple-900" />
                      <div className="text-xs text-purple-300 flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        <span>
                          {employeeData.completedModules} of {employeeData.totalModules} modules completed
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="text-sm text-purple-300">Improvement</div>
                      <div className="text-2xl font-bold">+{employeeData.improvement}%</div>
                      <Progress value={employeeData.improvement * 5} className="h-2 bg-purple-900" />
                      <div className="text-xs text-purple-300 flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        <span>{employeeData.streak} day streak</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Performance Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Training History */}
                <Card className="bg-purple-900/30 border-purple-500/30 text-purple-50">
                  <CardHeader>
                    <CardTitle className="text-lg">Training Progress</CardTitle>
                    <CardDescription className="text-purple-200">Score improvement over time</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                          data={employeeData.trainingHistory}
                          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                          <XAxis dataKey="month" stroke="#aaa" />
                          <YAxis stroke="#aaa" domain={[0, 100]} />
                          <Tooltip
                            contentStyle={{ backgroundColor: "#1e1b4b", borderColor: "#6d28d9", color: "#fff" }}
                            formatter={(value) => [`${value}%`, "Score"]}
                          />
                          <Line
                            type="monotone"
                            dataKey="score"
                            stroke="#8884d8"
                            strokeWidth={2}
                            dot={{ r: 4 }}
                            activeDot={{ r: 6 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Security Categories */}
                <Card className="bg-purple-900/30 border-purple-500/30 text-purple-50">
                  <CardHeader>
                    <CardTitle className="text-lg">Security Categories</CardTitle>
                    <CardDescription className="text-purple-200">Performance across security domains</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart outerRadius={90} data={employeeData.securityCategories}>
                          <PolarGrid stroke="#444" />
                          <PolarAngleAxis dataKey="name" stroke="#aaa" />
                          <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#aaa" />
                          <Radar
                            name="Employee Score"
                            dataKey="score"
                            stroke="#8884d8"
                            fill="#8884d8"
                            fillOpacity={0.6}
                          />
                          <Radar
                            name="Department Average"
                            dataKey="average"
                            stroke="#82ca9d"
                            fill="#82ca9d"
                            fillOpacity={0.6}
                          />
                          <Legend />
                          <Tooltip
                            contentStyle={{ backgroundColor: "#1e1b4b", borderColor: "#6d28d9", color: "#fff" }}
                            formatter={(value) => [`${value}%`, ""]}
                          />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Strengths and Weaknesses */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-purple-900/30 border-purple-500/30 text-purple-50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center">
                      <CheckCircle className="h-5 w-5 mr-2 text-green-400" />
                      Strengths
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {employeeData.strengths.length > 0 ? (
                      <ul className="space-y-2">
                        {employeeData.strengths.map((strength, index) => (
                          <li key={index} className="flex items-center">
                            <div className="h-2 w-2 rounded-full bg-green-400 mr-2"></div>
                            {strength}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-purple-300 italic">No notable strengths identified yet.</p>
                    )}
                  </CardContent>
                </Card>

                <Card className="bg-purple-900/30 border-purple-500/30 text-purple-50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center">
                      <AlertTriangle className="h-5 w-5 mr-2 text-yellow-400" />
                      Areas for Improvement
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {employeeData.weaknesses.length > 0 ? (
                      <ul className="space-y-2">
                        {employeeData.weaknesses.map((weakness, index) => (
                          <li key={index} className="flex items-center">
                            <div className="h-2 w-2 rounded-full bg-yellow-400 mr-2"></div>
                            {weakness}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-purple-300 italic">No significant areas for improvement.</p>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Recommended Actions */}
              <Card className="bg-purple-900/30 border-purple-500/30 text-purple-50">
                <CardHeader>
                  <CardTitle className="text-lg">Recommended Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {employeeData.weaknesses.length > 0 ? (
                      employeeData.weaknesses.map((weakness, index) => (
                        <li key={index} className="flex items-start">
                          <div className="h-5 w-5 rounded-full bg-purple-700 flex items-center justify-center text-white text-xs mr-2 mt-0.5">
                            {index + 1}
                          </div>
                          <div>
                            <div className="font-medium">Assign additional training in {weakness}</div>
                            <div className="text-sm text-purple-300">
                              Employee shows below-average performance in this area.
                            </div>
                          </div>
                        </li>
                      ))
                    ) : (
                      <li className="text-purple-300 italic">
                        No specific actions needed. Employee is performing well across all areas.
                      </li>
                    )}

                    {employeeData.completionRate < 80 && (
                      <li className="flex items-start">
                        <div className="h-5 w-5 rounded-full bg-purple-700 flex items-center justify-center text-white text-xs mr-2 mt-0.5">
                          {employeeData.weaknesses.length + 1}
                        </div>
                        <div>
                          <div className="font-medium">Encourage completion of remaining modules</div>
                          <div className="text-sm text-purple-300">
                            Employee has completed {employeeData.completedModules} of {employeeData.totalModules}{" "}
                            modules.
                          </div>
                        </div>
                      </li>
                    )}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button className="bg-purple-600 hover:bg-purple-700 w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Export Individual Report
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Department Comparison Tab */}
        <TabsContent value="comparison" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Completion Rate Comparison */}
            <Card className="bg-purple-900/30 border-purple-500/30 text-purple-50">
              <CardHeader>
                <CardTitle>Completion Rate by Department</CardTitle>
                <CardDescription className="text-purple-200">
                  Training completion percentage across departments
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={departmentAverages} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                      <XAxis dataKey="department" stroke="#aaa" />
                      <YAxis stroke="#aaa" domain={[0, 100]} />
                      <Tooltip
                        contentStyle={{ backgroundColor: "#1e1b4b", borderColor: "#6d28d9", color: "#fff" }}
                        formatter={(value) => [`${value}%`, "Completion Rate"]}
                      />
                      <Bar dataKey="completionRate" name="Completion Rate" fill="#8884d8" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Quiz Score Comparison */}
            <Card className="bg-purple-900/30 border-purple-500/30 text-purple-50">
              <CardHeader>
                <CardTitle>Quiz Scores by Department</CardTitle>
                <CardDescription className="text-purple-200">Average quiz scores across departments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={departmentAverages} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                      <XAxis dataKey="department" stroke="#aaa" />
                      <YAxis stroke="#aaa" domain={[0, 100]} />
                      <Tooltip
                        contentStyle={{ backgroundColor: "#1e1b4b", borderColor: "#6d28d9", color: "#fff" }}
                        formatter={(value) => [`${value}%`, "Quiz Score"]}
                      />
                      <Bar dataKey="quizScore" name="Quiz Score" fill="#82ca9d" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Time Spent Comparison */}
          <Card className="bg-purple-900/30 border-purple-500/30 text-purple-50">
            <CardHeader>
              <CardTitle>Time Spent on Training by Department</CardTitle>
              <CardDescription className="text-purple-200">Average hours spent on training modules</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={departmentAverages} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                    <XAxis dataKey="department" stroke="#aaa" />
                    <YAxis stroke="#aaa" />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1e1b4b", borderColor: "#6d28d9", color: "#fff" }}
                      formatter={(value) => [`${value} hours`, "Time Spent"]}
                    />
                    <Bar dataKey="timeSpent" name="Time Spent (hours)" fill="#ffc658" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Department Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {departmentAverages.map((dept) => (
              <Card key={dept.department} className="bg-purple-900/30 border-purple-500/30 text-purple-50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{dept.department} Department</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-purple-200">Completion Rate</span>
                      <span>{dept.completionRate}%</span>
                    </div>
                    <Progress value={dept.completionRate} className="h-1.5 bg-purple-900" />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-purple-200">Quiz Score</span>
                      <span>{dept.quizScore}%</span>
                    </div>
                    <Progress value={dept.quizScore} className="h-1.5 bg-purple-900" />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-purple-200">Time Spent</span>
                      <span>{dept.timeSpent} hrs</span>
                    </div>
                    <Progress value={(dept.timeSpent / 20) * 100} className="h-1.5 bg-purple-900" />
                  </div>

                  <div className="pt-2">
                    <Badge
                      className={`
                        ${dept.quizScore >= 80 ? "bg-green-500/20 text-green-300" : ""}
                        ${dept.quizScore >= 60 && dept.quizScore < 80 ? "bg-yellow-500/20 text-yellow-300" : ""}
                        ${dept.quizScore < 60 ? "bg-red-500/20 text-red-300" : ""}
                      `}
                    >
                      {dept.quizScore >= 80
                        ? "High Performance"
                        : dept.quizScore >= 60
                          ? "Average Performance"
                          : "Needs Improvement"}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Training Modules Tab */}
        <TabsContent value="modules" className="space-y-6">
          {/* Module Completion Chart */}
          <Card className="bg-purple-900/30 border-purple-500/30 text-purple-50">
            <CardHeader>
              <CardTitle>Training Module Completion Rates</CardTitle>
              <CardDescription className="text-purple-200">
                Percentage of employees who have completed each module
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={trainingModules}
                    layout="vertical"
                    margin={{ top: 20, right: 30, left: 100, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#444" horizontal={false} />
                    <XAxis type="number" domain={[0, 100]} stroke="#aaa" />
                    <YAxis dataKey="name" type="category" stroke="#aaa" width={80} tick={{ fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1e1b4b", borderColor: "#6d28d9", color: "#fff" }}
                      formatter={(value) => [`${value}%`, "Completion Rate"]}
                    />
                    <Bar dataKey="completion" name="Completion Rate" fill="#8884d8" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Module Details */}
          <div className="space-y-4">
            {trainingModules.map((module, index) => (
              <Card key={module.name} className="bg-purple-900/30 border-purple-500/30 text-purple-50">
                <CardHeader className="py-4">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-purple-700 flex items-center justify-center">
                        <BarChart2 className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-base">{module.name}</CardTitle>
                        <CardDescription className="text-purple-200">
                          {module.completion}% completion rate
                        </CardDescription>
                      </div>
                    </div>
                    <Badge
                      className={`
                        ${module.completion >= 80 ? "bg-green-500/20 text-green-300" : ""}
                        ${module.completion >= 60 && module.completion < 80 ? "bg-yellow-500/20 text-yellow-300" : ""}
                        ${module.completion < 60 ? "bg-red-500/20 text-red-300" : ""}
                      `}
                    >
                      {module.completion >= 80
                        ? "High Adoption"
                        : module.completion >= 60
                          ? "Medium Adoption"
                          : "Low Adoption"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="py-0">
                  <Progress value={module.completion} className="h-2 bg-purple-900" />
                </CardContent>
                <CardFooter className="py-4 flex justify-between">
                  <div className="text-sm text-purple-200">
                    {module.completion < 60
                      ? "Recommended: Send reminder to employees who haven't completed this module."
                      : "No action needed at this time."}
                  </div>
                  <Button variant="outline" className="border-purple-500/30 text-purple-200">
                    View Details
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
