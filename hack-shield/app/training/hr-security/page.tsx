"use client"

import { HRSecuritySimulations } from "@/components/training/hr-security-simulations"
import { AppLayout } from "@/components/layout/app-layout"
import Image from "next/image"

export default function HRSecurityTrainingPage() {
  return (
    <AppLayout>
      <div className="container py-8">
        <div className="flex items-center gap-3 mb-6">
          <Image src="/images/hack-shield-logo.png" alt="Hack Shield Logo" width={40} height={40} />
          <h1 className="text-3xl font-bold">HR Department Security Training</h1>
        </div>

        <div className="mb-8 p-6 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-950 dark:to-blue-950 rounded-lg shadow-sm">
          <h2 className="text-xl font-semibold mb-3">Interactive Security Simulations</h2>
          <p className="text-muted-foreground">
            These interactive simulations will help you identify and respond to common security threats targeting HR
            departments. Complete both challenges to test your security awareness skills.
          </p>
        </div>

        <HRSecuritySimulations />

        <div className="mt-10 p-6 border rounded-lg bg-amber-50 dark:bg-amber-950">
          <h2 className="text-xl font-semibold mb-3">Security Best Practices for HR</h2>
          <ul className="space-y-2 list-disc pl-5">
            <li>Always verify the identity of anyone requesting sensitive employee information</li>
            <li>Check email domains carefully for lookalike domains or misspellings</li>
            <li>Be suspicious of urgent requests that pressure you to act quickly</li>
            <li>Never send sensitive information via unsecured channels or personal email addresses</li>
            <li>When in doubt, contact the requester through official channels to verify the request</li>
            <li>Report suspicious communications to your IT security team immediately</li>
          </ul>
        </div>
      </div>
    </AppLayout>
  )
}
