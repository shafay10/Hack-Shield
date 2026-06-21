"use client"

import type { Department } from "@/types/dashboard"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Shield } from "lucide-react"

interface ChallengeSectionProps {
  department: Department
  onStartChallenge: () => void
}

export function ChallengeSection({ department, onStartChallenge }: ChallengeSectionProps) {
  const departmentDescriptions: Record<Department, string> = {
    HR: "Test your knowledge of HR security best practices, including handling sensitive employee data, recognizing phishing attempts targeting HR, and implementing secure onboarding and offboarding procedures.",
    IT: "Challenge yourself with IT security scenarios covering network security, system hardening, vulnerability management, and incident response procedures.",
    Finance:
      "Explore financial security challenges including fraud prevention, secure payment processing, and protecting sensitive financial information from common attack vectors.",
    Marketing:
      "Learn about marketing-specific security concerns including social media account protection, customer data privacy, and securing your digital marketing assets.",
  }

  return (
    <Card className="purple-gradient-card border-purple-500/20 overflow-hidden">
      <CardContent className="p-6">
        <div className="flex flex-col items-center text-center gap-6">
          <div className="w-20 h-20 rounded-full bg-purple-900/50 flex items-center justify-center">
            <Shield className="h-10 w-10 text-purple-300" />
          </div>

          <div>
            <h3 className="text-2xl font-bold text-white mb-2">{department} Security Challenge</h3>
            <p className="text-purple-200 mb-6">{departmentDescriptions[department]}</p>
          </div>

          <Button onClick={onStartChallenge} size="lg" className="bg-purple-500 hover:bg-purple-600 text-white px-8">
            Start Challenge
          </Button>

          <p className="text-sm text-purple-300">
            Complete this challenge to earn XP and unlock the {department} Specialist badge!
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
