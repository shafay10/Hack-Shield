"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FlashcardSet } from "./flashcard-set"
import { useToast } from "@/hooks/use-toast"
import type { Department, FlashcardQuestion, FlashcardProgress } from "@/types/flashcard"

// Mock data for flashcard questions
const mockFlashcards: Record<Department, FlashcardQuestion[]> = {
  HR: [
    {
      id: "hr-1",
      department: "HR",
      question: "What is the most secure way to share employee personal information?",
      options: [
        "Via email with password protection",
        "Through an encrypted secure file sharing system",
        "Using a private messaging app",
        "On a shared network drive with restricted access",
      ],
      correct_answer: "Through an encrypted secure file sharing system",
      explanation:
        "Encrypted secure file sharing systems provide end-to-end encryption and access controls specifically designed for sensitive data.",
      xp_reward: 50,
      difficulty: "medium",
      time_estimate: 2,
    },
    {
      id: "hr-2",
      department: "HR",
      question: "Which of the following is a sign of a phishing email targeting HR?",
      options: [
        "Requests to update company policy documents",
        "Urgent requests for employee W-2 or tax information",
        "Meeting invitations from known colleagues",
        "Company newsletter from the communications department",
      ],
      correct_answer: "Urgent requests for employee W-2 or tax information",
      explanation:
        "Phishers often create a false sense of urgency to trick HR personnel into sharing sensitive tax information or employee data.",
      xp_reward: 50,
      difficulty: "medium",
      time_estimate: 2,
    },
    {
      id: "hr-3",
      department: "HR",
      question: "What is the best practice for storing employee passwords?",
      options: [
        "In an encrypted spreadsheet",
        "Written down in a locked cabinet",
        "Using a password manager",
        "In a shared document with limited access",
      ],
      correct_answer: "Using a password manager",
      explanation:
        "Password managers securely encrypt and store passwords while providing convenient access when needed.",
      xp_reward: 50,
      difficulty: "medium",
      time_estimate: 2,
    },
  ],
  IT: [
    {
      id: "it-1",
      department: "IT",
      question: "Which of the following is the most secure authentication method?",
      options: ["Username and password", "PIN code", "Multi-factor authentication", "Security questions"],
      correct_answer: "Multi-factor authentication",
      explanation:
        "Multi-factor authentication combines multiple verification methods, significantly reducing the risk of unauthorized access even if one factor is compromised.",
      xp_reward: 75,
      difficulty: "medium",
      time_estimate: 2,
    },
    {
      id: "it-2",
      department: "IT",
      question: "What is a zero-day vulnerability?",
      options: [
        "A vulnerability that has existed for less than 24 hours",
        "A vulnerability that has been patched for zero days",
        "A vulnerability unknown to the software vendor with no available fix",
        "A vulnerability that requires zero clicks to exploit",
      ],
      correct_answer: "A vulnerability unknown to the software vendor with no available fix",
      explanation:
        "Zero-day vulnerabilities are unknown to the software vendor and therefore have no patches available, making them particularly dangerous.",
      xp_reward: 75,
      difficulty: "hard",
      time_estimate: 2,
    },
    {
      id: "it-3",
      department: "IT",
      question: "Which network protocol encrypts data in transit?",
      options: ["HTTP", "FTP", "HTTPS", "SMTP"],
      correct_answer: "HTTPS",
      explanation:
        "HTTPS (Hypertext Transfer Protocol Secure) encrypts data in transit between web browsers and servers using TLS/SSL.",
      xp_reward: 75,
      difficulty: "medium",
      time_estimate: 2,
    },
  ],
  Finance: [
    {
      id: "finance-1",
      department: "Finance",
      question: "What is the most common type of attack targeting financial departments?",
      options: ["DDoS attacks", "Business Email Compromise (BEC)", "SQL injection", "Cross-site scripting"],
      correct_answer: "Business Email Compromise (BEC)",
      explanation:
        "BEC attacks specifically target finance departments with sophisticated email spoofing to trick employees into making fraudulent wire transfers.",
      xp_reward: 60,
      difficulty: "medium",
      time_estimate: 2,
    },
    {
      id: "finance-2",
      department: "Finance",
      question: "Which of the following is the best practice for wire transfer security?",
      options: [
        "Verify requests via the same email chain",
        "Process all urgent requests immediately",
        "Verify requests through a different communication channel",
        "Use the same approval process for all transfer amounts",
      ],
      correct_answer: "Verify requests through a different communication channel",
      explanation:
        "Using a different communication channel (like phone or in-person) to verify wire transfer requests helps prevent BEC fraud.",
      xp_reward: 60,
      difficulty: "medium",
      time_estimate: 2,
    },
    {
      id: "finance-3",
      department: "Finance",
      question: "What is a key indicator of a financial phishing attempt?",
      options: [
        "Requests from known vendors",
        "Invoices with company letterhead",
        "Changed banking details with urgent payment requests",
        "Quarterly financial reports",
      ],
      correct_answer: "Changed banking details with urgent payment requests",
      explanation:
        "Sudden changes to banking details combined with urgency is a classic sign of financial fraud attempts.",
      xp_reward: 60,
      difficulty: "medium",
      time_estimate: 2,
    },
  ],
  Marketing: [
    {
      id: "marketing-1",
      department: "Marketing",
      question: "What is the biggest security risk when using social media for marketing?",
      options: [
        "Posting too frequently",
        "Compromised account credentials",
        "Using too many hashtags",
        "Posting during off-hours",
      ],
      correct_answer: "Compromised account credentials",
      explanation:
        "Compromised social media credentials can lead to brand damage, data theft, and malicious content being posted under your company's name.",
      xp_reward: 40,
      difficulty: "easy",
      time_estimate: 2,
    },
    {
      id: "marketing-2",
      department: "Marketing",
      question: "Which practice best protects customer data collected through marketing campaigns?",
      options: [
        "Storing all data indefinitely for future campaigns",
        "Collecting only necessary data and defining retention periods",
        "Sharing data with partners to expand reach",
        "Using public cloud storage for easy access",
      ],
      correct_answer: "Collecting only necessary data and defining retention periods",
      explanation:
        "Data minimization and defined retention periods reduce risk exposure and comply with data protection regulations like GDPR.",
      xp_reward: 40,
      difficulty: "easy",
      time_estimate: 2,
    },
    {
      id: "marketing-3",
      department: "Marketing",
      question:
        "What security measure should be implemented for marketing landing pages that collect user information?",
      options: ["CAPTCHA only", "Password protection", "SSL/TLS encryption (HTTPS)", "IP address filtering"],
      correct_answer: "SSL/TLS encryption (HTTPS)",
      explanation: "HTTPS encryption protects data submitted through forms from being intercepted in transit.",
      xp_reward: 40,
      difficulty: "easy",
      time_estimate: 2,
    },
  ],
}

// Mock training modules
const trainingModules = [
  {
    id: "hr-basics",
    title: "HR Data Protection",
    description: "Learn how to protect sensitive employee information and recognize HR-targeted threats",
    department: "HR" as Department,
    difficulty: "medium" as const,
    xp_reward: 150,
    time_estimate: 10,
    isLocked: false,
  },
  {
    id: "it-security",
    title: "IT Security Fundamentals",
    description: "Master the core concepts of network security and vulnerability management",
    department: "IT" as Department,
    difficulty: "hard" as const,
    xp_reward: 225,
    time_estimate: 15,
    isLocked: false,
  },
  {
    id: "finance-fraud",
    title: "Financial Fraud Prevention",
    description: "Identify and prevent common financial fraud attempts targeting your organization",
    department: "Finance" as Department,
    difficulty: "medium" as const,
    xp_reward: 180,
    time_estimate: 12,
    isLocked: false,
  },
  {
    id: "marketing-security",
    title: "Marketing Security Essentials",
    description: "Secure your marketing channels and protect customer data",
    department: "Marketing" as Department,
    difficulty: "easy" as const,
    xp_reward: 120,
    time_estimate: 8,
    isLocked: false,
  },
]

export function TrainingModule() {
  const [selectedDepartment, setSelectedDepartment] = useState<Department>("IT")
  const [totalXpEarned, setTotalXpEarned] = useState(0)
  const { toast } = useToast()

  const handleModuleComplete = (progress: FlashcardProgress) => {
    toast({
      title: "Training Complete!",
      description: `You earned ${progress.xpEarned} XP and answered ${progress.correctAnswers} of ${progress.totalQuestions} questions correctly.`,
    })
  }

  const handleXpEarned = (xp: number) => {
    setTotalXpEarned((prev) => prev + xp)

    toast({
      title: "XP Earned!",
      description: `+${xp} XP`,
      variant: "success",
    })
  }

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Security Challenges</h1>
        <div className="flex items-center gap-2">
          <span className="text-sm text-purple-300">Total XP Earned:</span>
          <span className="text-lg font-bold text-purple-400">{totalXpEarned} XP</span>
        </div>
      </div>

      <Tabs
        defaultValue={selectedDepartment}
        value={selectedDepartment}
        onValueChange={(value) => setSelectedDepartment(value as Department)}
        className="w-full"
      >
        <TabsList className="grid grid-cols-4 mb-6">
          <TabsTrigger value="HR" className="data-[state=active]:bg-pink-600 data-[state=active]:text-white">
            HR
          </TabsTrigger>
          <TabsTrigger value="IT" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
            IT
          </TabsTrigger>
          <TabsTrigger value="Finance" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
            Finance
          </TabsTrigger>
          <TabsTrigger value="Marketing" className="data-[state=active]:bg-yellow-600 data-[state=active]:text-white">
            Marketing
          </TabsTrigger>
        </TabsList>

        {Object.keys(mockFlashcards).map((dept) => (
          <TabsContent key={dept} value={dept} className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {trainingModules
                .filter((module) => module.department === dept)
                .map((module) => (
                  <FlashcardSet
                    key={module.id}
                    title={module.title}
                    description={module.description}
                    questions={mockFlashcards[module.department as Department]}
                    department={module.department}
                    difficulty={module.difficulty}
                    xp_reward={module.xp_reward}
                    time_estimate={module.time_estimate}
                    isLocked={module.isLocked}
                    onComplete={handleModuleComplete}
                    onXpEarned={handleXpEarned}
                  />
                ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
