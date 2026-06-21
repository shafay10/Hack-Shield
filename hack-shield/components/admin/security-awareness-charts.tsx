"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  LineChart,
  Line,
} from "recharts"
import { SecuritySummaryCard } from "./security-summary-card"

// Mock data for department security awareness
const departmentScores = [
  { department: "HR", score: 72, color: "#ec4899" },
  { department: "IT", score: 89, color: "#a855f7" },
  { department: "Finance", score: 68, color: "#22c55e" },
  { department: "Marketing", score: 61, color: "#eab308" },
]

// Mock data for security metrics by department
const securityMetrics = [
  {
    department: "HR",
    phishingAwareness: 65,
    passwordSecurity: 70,
    dataProtection: 75,
    physicalSecurity: 80,
    socialEngineering: 68,
  },
  {
    department: "IT",
    phishingAwareness: 90,
    passwordSecurity: 95,
    dataProtection: 85,
    physicalSecurity: 88,
    socialEngineering: 87,
  },
  {
    department: "Finance",
    phishingAwareness: 75,
    passwordSecurity: 68,
    dataProtection: 72,
    physicalSecurity: 65,
    socialEngineering: 60,
  },
  {
    department: "Marketing",
    phishingAwareness: 60,
    passwordSecurity: 55,
    dataProtection: 65,
    physicalSecurity: 70,
    socialEngineering: 55,
  },
]

// Format the radar data for the chart
const radarData = [
  { subject: "Phishing Awareness", HR: 65, IT: 90, Finance: 75, Marketing: 60, fullMark: 100 },
  { subject: "Password Security", HR: 70, IT: 95, Finance: 68, Marketing: 55, fullMark: 100 },
  { subject: "Data Protection", HR: 75, IT: 85, Finance: 72, Marketing: 65, fullMark: 100 },
  { subject: "Physical Security", HR: 80, IT: 88, Finance: 65, Marketing: 70, fullMark: 100 },
  { subject: "Social Engineering", HR: 68, IT: 87, Finance: 60, Marketing: 55, fullMark: 100 },
]

// Mock data for progress over time
const progressOverTime = [
  { month: "Jan", HR: 45, IT: 65, Finance: 40, Marketing: 35 },
  { month: "Feb", HR: 50, IT: 70, Finance: 45, Marketing: 40 },
  { month: "Mar", HR: 55, IT: 75, Finance: 50, Marketing: 45 },
  { month: "Apr", HR: 60, IT: 80, Finance: 55, Marketing: 50 },
  { month: "May", HR: 65, IT: 85, Finance: 60, Marketing: 55 },
  { month: "Jun", HR: 72, IT: 89, Finance: 68, Marketing: 61 },
]

export function SecurityAwarenessCharts() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Security Awareness Analytics</h2>

      {/* Security Summary Card */}
      <SecuritySummaryCard />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <Card className="bg-purple-900/30 border-purple-500/30 text-purple-50">
          <CardHeader>
            <CardTitle>Department Security Scores</CardTitle>
            <CardDescription className="text-purple-200">
              Overall security awareness scores by department
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={departmentScores}
                  margin={{
                    top: 20,
                    right: 30,
                    left: 20,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                  <XAxis dataKey="department" stroke="#aaa" />
                  <YAxis stroke="#aaa" domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#1e1b4b", borderColor: "#6d28d9", color: "#fff" }}
                    formatter={(value) => [`${value}%`, "Score"]}
                  />
                  <Legend />
                  <Bar
                    dataKey="score"
                    name="Security Score"
                    fill="#8884d8"
                    radius={[4, 4, 0, 0]}
                    barSize={60}
                    data={departmentScores.map((item) => ({
                      ...item,
                      fill: item.color,
                    }))}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Radar Chart */}
        <Card className="bg-purple-900/30 border-purple-500/30 text-purple-50">
          <CardHeader>
            <CardTitle>Security Metrics Comparison</CardTitle>
            <CardDescription className="text-purple-200">Detailed security metrics by department</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart outerRadius={90} data={radarData}>
                  <PolarGrid stroke="#444" />
                  <PolarAngleAxis dataKey="subject" stroke="#aaa" />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#aaa" />
                  <Radar name="HR" dataKey="HR" stroke="#ec4899" fill="#ec4899" fillOpacity={0.2} />
                  <Radar name="IT" dataKey="IT" stroke="#a855f7" fill="#a855f7" fillOpacity={0.2} />
                  <Radar name="Finance" dataKey="Finance" stroke="#22c55e" fill="#22c55e" fillOpacity={0.2} />
                  <Radar name="Marketing" dataKey="Marketing" stroke="#eab308" fill="#eab308" fillOpacity={0.2} />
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

        {/* Line Chart */}
        <Card className="bg-purple-900/30 border-purple-500/30 text-purple-50 lg:col-span-2">
          <CardHeader>
            <CardTitle>Security Awareness Progress</CardTitle>
            <CardDescription className="text-purple-200">Department progress over the last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={progressOverTime}
                  margin={{
                    top: 20,
                    right: 30,
                    left: 20,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                  <XAxis dataKey="month" stroke="#aaa" />
                  <YAxis stroke="#aaa" domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#1e1b4b", borderColor: "#6d28d9", color: "#fff" }}
                    formatter={(value) => [`${value}%`, ""]}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="HR" stroke="#ec4899" activeDot={{ r: 8 }} strokeWidth={2} />
                  <Line type="monotone" dataKey="IT" stroke="#a855f7" activeDot={{ r: 8 }} strokeWidth={2} />
                  <Line type="monotone" dataKey="Finance" stroke="#22c55e" activeDot={{ r: 8 }} strokeWidth={2} />
                  <Line type="monotone" dataKey="Marketing" stroke="#eab308" activeDot={{ r: 8 }} strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
