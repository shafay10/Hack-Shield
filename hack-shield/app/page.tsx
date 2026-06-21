"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, ArrowRight, ChevronRight, Zap, Trophy, Award } from "lucide-react"
import Link from "next/link"
import { isLoggedIn, getCurrentUser } from "@/lib/auth-utils"

export default function HomePage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in
    if (isLoggedIn()) {
      setUser(getCurrentUser())
    }
    setLoading(false)
  }, [])

  return (
    <div className="flex min-h-screen flex-col purple-gradient">
      <header className="sticky top-0 z-50 w-full border-b border-purple-500/20 bg-purple-900/20 backdrop-blur supports-[backdrop-filter]:bg-purple-900/20">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-lg font-bold text-white">
            <div className="flex h-10 w-10 items-center justify-center rounded-md">
              <img src="/images/hack-shield-logo.png" alt="Hack Shield Logo" className="h-10 w-10" />
            </div>
            <span>Hack Shield</span>
          </Link>
          <div className="flex items-center gap-4">
            {loading ? (
              <div className="h-10 w-24 bg-purple-800/50 rounded animate-pulse"></div>
            ) : user ? (
              <div className="flex items-center gap-3">
                <div className="text-white text-sm">
                  Welcome, <span className="font-semibold">{user.name}</span>
                </div>
                <Link href="/employee-dashboard">
                  <Button variant="outline" className="border-purple-300 text-white hover:bg-purple-800">
                    Dashboard
                  </Button>
                </Link>
              </div>
            ) : (
              <Link href="/employee-login">
                <Button variant="outline" className="border-purple-300 text-white hover:bg-purple-800">
                  Sign In
                </Button>
              </Link>
            )}
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="relative py-24 md:py-32 lg:py-40">
          <div className="container relative z-10">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-white">
                Level Up Your Company's Cybersecurity Defense
              </h1>
              <p className="mt-6 text-lg md:text-xl text-purple-100">
                Train your team with gamified, real-world cybersecurity challenges. Build a strong security culture
                through engaging, department-specific scenarios.
              </p>
              <div className="mt-10">
                {user ? (
                  <Link href="/employee-dashboard">
                    <Button size="lg" className="bg-purple-500 hover:bg-purple-600 text-white">
                      Continue Training
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                ) : (
                  <Link href="/employee-login">
                    <Button size="lg" className="bg-purple-500 hover:bg-purple-600 text-white">
                      Start Training
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-[#2a2646]">
          <div className="container">
            <h2 className="text-3xl font-bold text-center mb-12 text-white">Why Choose Hack Shield?</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <Card className="purple-gradient-card border-purple-500/20 text-white">
                <CardHeader className="pb-2">
                  <div className="mb-2 w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center">
                    <Shield className="h-6 w-6 text-purple-300" />
                  </div>
                  <CardTitle className="text-white">Department-Specific Training</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-purple-200">
                    Tailored challenges for HR, IT, Finance, and Marketing teams to address unique security risks.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="purple-gradient-card border-purple-500/20 text-white">
                <CardHeader className="pb-2">
                  <div className="mb-2 w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center">
                    <Zap className="h-6 w-6 text-purple-300" />
                  </div>
                  <CardTitle className="text-white">Real-World Scenarios</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-purple-200">
                    Phishing, malware, and social engineering simulations that mirror actual cyber threats.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="purple-gradient-card border-purple-500/20 text-white">
                <CardHeader className="pb-2">
                  <div className="mb-2 w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center">
                    <Trophy className="h-6 w-6 text-purple-300" />
                  </div>
                  <CardTitle className="text-white">Gamified Learning</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-purple-200">
                    XP, badges, and progress tracking to keep employees motivated and engaged.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="purple-gradient-card border-purple-500/20 text-white">
                <CardHeader className="pb-2">
                  <div className="mb-2 w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center">
                    <Award className="h-6 w-6 text-purple-300" />
                  </div>
                  <CardTitle className="text-white">Skill Progression</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-purple-200">
                    Structured learning paths to level up expertise from beginner to security champion.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="bg-purple-900/50 py-16">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold mb-4 text-white">Ready to strengthen your security?</h2>
              <p className="text-lg text-purple-200 mb-8">
                Join organizations that trust Hack Shield to train their teams in cybersecurity best practices.
              </p>
              <Link href="/employee-login">
                <Button size="lg" className="bg-purple-500 hover:bg-purple-600 text-white">
                  Get Started Now
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-purple-500/20 py-6 md:py-8 bg-[#2a2646]">
        <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <img src="/images/hack-shield-logo.png" alt="Hack Shield Logo" className="h-5 w-5" />
            <p className="text-sm text-purple-200">© {new Date().getFullYear()} Hack Shield. All rights reserved.</p>
          </div>
          <nav className="flex gap-4 text-sm text-purple-200">
            <Link href="#" className="hover:text-purple-300 transition-colors">
              Privacy
            </Link>
            <Link href="#" className="hover:text-purple-300 transition-colors">
              Terms
            </Link>
            <Link href="#" className="hover:text-purple-300 transition-colors">
              Contact
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}
