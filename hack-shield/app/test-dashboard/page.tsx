"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Shield, Users, BarChart3, Trophy } from "lucide-react"
import Link from "next/link"

export default function TestDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-purple-900 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">Test Dashboard (No Auth)</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-purple-800/30 border-purple-500/20">
            <CardHeader>
              <Shield className="h-8 w-8 text-purple-400 mb-2" />
              <CardTitle className="text-white">Security Score</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-white">85%</p>
              <p className="text-purple-200">Above average</p>
            </CardContent>
          </Card>

          <Card className="bg-purple-800/30 border-purple-500/20">
            <CardHeader>
              <Users className="h-8 w-8 text-blue-400 mb-2" />
              <CardTitle className="text-white">Team Members</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-white">24</p>
              <p className="text-purple-200">Active users</p>
            </CardContent>
          </Card>

          <Card className="bg-purple-800/30 border-purple-500/20">
            <CardHeader>
              <BarChart3 className="h-8 w-8 text-green-400 mb-2" />
              <CardTitle className="text-white">Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-white">67%</p>
              <p className="text-purple-200">Completed</p>
            </CardContent>
          </Card>

          <Card className="bg-purple-800/30 border-purple-500/20">
            <CardHeader>
              <Trophy className="h-8 w-8 text-yellow-400 mb-2" />
              <CardTitle className="text-white">Achievements</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-white">12</p>
              <p className="text-purple-200">Badges earned</p>
            </CardContent>
          </Card>
        </div>

        <div className="flex gap-4">
          <Link href="/employee-login">
            <Button className="bg-purple-600 hover:bg-purple-700">Go to Employee Login</Button>
          </Link>
          <Link href="/employee-dashboard">
            <Button className="bg-blue-600 hover:bg-blue-700">Try Employee Dashboard</Button>
          </Link>
          <Link href="/">
            <Button variant="outline" className="text-white border-white hover:bg-white/10">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
