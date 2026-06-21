import { SimpleSecuritySimulations } from "@/components/training/simple-security-simulations"
import { ProgressTracker } from "@/components/dashboard/progress-tracker"

export default function SecurityTrainingPage() {
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-white mb-2">Security Training Center</h1>
        <p className="text-purple-200">Complete security challenges to earn badges and level up</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <SimpleSecuritySimulations />
        </div>
        <div className="lg:col-span-1">
          <ProgressTracker />
        </div>
      </div>
    </div>
  )
}
