"use client"

import { TrainingModule } from "@/components/training/training-module"
import { AppLayout } from "@/components/layout/app-layout"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Shield, Users, Building, CreditCard, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function TrainingPage() {
  const departmentTrainings = [
    {
      title: "HR Department",
      description: "Learn to identify phishing attempts and social engineering targeting HR data",
      icon: Users,
      link: "/training/hr-security",
      color: "text-blue-500",
      bgColor: "bg-blue-50 dark:bg-blue-950",
    },
    {
      title: "IT Department",
      description: "Security protocols for system access and data protection",
      icon: Shield,
      link: "#",
      color: "text-purple-500",
      bgColor: "bg-purple-50 dark:bg-purple-950",
    },
    {
      title: "Finance Department",
      description: "Preventing financial fraud and securing payment systems",
      icon: CreditCard,
      link: "#",
      color: "text-green-500",
      bgColor: "bg-green-50 dark:bg-green-950",
    },
    {
      title: "Executive Team",
      description: "Security leadership and organizational risk management",
      icon: Building,
      link: "#",
      color: "text-amber-500",
      bgColor: "bg-amber-50 dark:bg-amber-950",
    },
  ]

  return (
    <AppLayout>
      <div className="container py-8">
        <div className="flex items-center gap-3 mb-6">
          <Image src="/images/hack-shield-logo.png" alt="Hack Shield Logo" width={40} height={40} />
          <h1 className="text-3xl font-bold">Security Training</h1>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Department-Specific Training</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {departmentTrainings.map((training) => (
              <Card key={training.title} className="shadow-sm hover:shadow-md transition-shadow">
                <CardHeader className={`${training.bgColor}`}>
                  <div className="flex items-center gap-2">
                    <training.icon className={`h-5 w-5 ${training.color}`} />
                    <CardTitle className="text-lg">{training.title}</CardTitle>
                  </div>
                  <CardDescription>{training.description}</CardDescription>
                </CardHeader>
                <CardFooter className="pt-4">
                  <Button asChild variant="ghost" className="gap-1 ml-auto">
                    <Link href={training.link}>
                      Start Training <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <h2 className="text-xl font-semibold mb-4">General Security Training</h2>
          <TrainingModule />
        </div>
      </div>
    </AppLayout>
  )
}
