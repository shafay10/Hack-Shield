import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, AlertTriangle, CheckCircle } from "lucide-react"

export function SecuritySummaryCard() {
  return (
    <Card className="bg-purple-900/30 border-purple-500/30 text-purple-50 mb-6">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-purple-400" />
          <CardTitle>Security Awareness Summary</CardTitle>
        </div>
        <CardDescription className="text-purple-200">Overall security posture of your organization</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-3 bg-purple-800/20 p-4 rounded-lg">
            <div className="h-10 w-10 rounded-full bg-green-500/20 flex items-center justify-center">
              <CheckCircle className="h-5 w-5 text-green-500" />
            </div>
            <div>
              <p className="text-sm text-purple-200">Overall Score</p>
              <p className="text-2xl font-bold text-white">72%</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-purple-800/20 p-4 rounded-lg">
            <div className="h-10 w-10 rounded-full bg-yellow-500/20 flex items-center justify-center">
              <AlertTriangle className="h-5 w-5 text-yellow-500" />
            </div>
            <div>
              <p className="text-sm text-purple-200">Risk Areas</p>
              <p className="text-2xl font-bold text-white">3</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-purple-800/20 p-4 rounded-lg">
            <div className="h-10 w-10 rounded-full bg-purple-500/20 flex items-center justify-center">
              <Shield className="h-5 w-5 text-purple-500" />
            </div>
            <div>
              <p className="text-sm text-purple-200">Training Completion</p>
              <p className="text-2xl font-bold text-white">68%</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
