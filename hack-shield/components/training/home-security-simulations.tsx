"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, AlertCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function HomeSecuritySimulations() {
  return (
    <div className="space-y-8">
      <PhishingSimulation />
      <ScamCallSimulation />
      <div className="mt-8 text-center">
        <Link href="/security-training">
          <Button className="bg-purple-600 hover:bg-purple-700">View All Security Challenges & Track Progress</Button>
        </Link>
      </div>
    </div>
  )
}

function PhishingSimulation() {
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [hasSubmitted, setHasSubmitted] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)

  const handleSubmit = () => {
    if (!selectedOption) return
    setIsCorrect(selectedOption === "D")
    setHasSubmitted(true)
  }

  const resetSimulation = () => {
    setSelectedOption(null)
    setHasSubmitted(false)
    setIsCorrect(false)
  }

  return (
    <Card className="shadow-md">
      <CardHeader className="bg-blue-50 dark:bg-blue-950">
        <CardTitle className="flex items-center gap-2">
          <Image src="/images/hack-shield-logo.png" alt="Hack Shield Logo" width={24} height={24} />
          Phishing Email Challenge
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="border rounded-md p-4 mb-6 bg-white">
          <div className="border-b pb-2 mb-3">
            <div>
              <strong>From:</strong> hr-payroll-update@hrpayro1l-system.com
            </div>
            <div>
              <strong>To:</strong> you@company.com
            </div>
            <div>
              <strong>Subject:</strong> URGENT: Employee Benefits Portal Update Required
            </div>
            <div>
              <strong>Date:</strong> Today, 10:23 AM
            </div>
          </div>
          <div className="text-sm">
            Dear HR Team Member,
            <br />
            <br />
            We have detected that your employee benefits portal requires an immediate security update. This is urgent
            and must be completed within 24 hours to avoid data loss.
            <br />
            <br />
            Please click the link below to verify your account and update your credentials:
            <br />
            <br />
            [Update Employee Benefits Portal Now]
            <br />
            <br />
            If you have any questions, please do not reply to this email but contact us at support@hrpayro1l-system.com.
            <br />
            <br />
            Thank you for your prompt attention to this matter.
            <br />
            <br />
            Best regards,
            <br />
            HR Payroll System Support Team
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-4">What security red flags can you identify in this email?</h3>

          <div className="space-y-2">
            <div className="flex items-center">
              <input
                type="radio"
                id="option-A"
                name="phishing-option"
                className="mr-2"
                checked={selectedOption === "A"}
                onChange={() => setSelectedOption("A")}
              />
              <label htmlFor="option-A">
                A: The sender's email domain is suspicious (hrpayro1l-system.com instead of hrpayroll-system.com)
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="radio"
                id="option-B"
                name="phishing-option"
                className="mr-2"
                checked={selectedOption === "B"}
                onChange={() => setSelectedOption("B")}
              />
              <label htmlFor="option-B">B: There's an urgent request creating pressure to act quickly</label>
            </div>

            <div className="flex items-center">
              <input
                type="radio"
                id="option-C"
                name="phishing-option"
                className="mr-2"
                checked={selectedOption === "C"}
                onChange={() => setSelectedOption("C")}
              />
              <label htmlFor="option-C">C: There's a suspicious link asking for credential updates</label>
            </div>

            <div className="flex items-center">
              <input
                type="radio"
                id="option-D"
                name="phishing-option"
                className="mr-2"
                checked={selectedOption === "D"}
                onChange={() => setSelectedOption("D")}
              />
              <label htmlFor="option-D">D: All of the above</label>
            </div>
          </div>
        </div>

        {hasSubmitted && (
          <div className={`p-4 rounded-md mb-4 ${isCorrect ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"}`}>
            <div className="flex items-start gap-2">
              {isCorrect ? (
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              ) : (
                <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
              )}
              <p>
                {isCorrect
                  ? "Excellent job! You correctly identified multiple red flags in this phishing attempt. The email uses a lookalike domain (note the '1' instead of 'l' in 'payro1l'), creates false urgency, and asks you to click a suspicious link to update credentials - all classic phishing tactics."
                  : "Not quite. This email contains multiple red flags: a lookalike domain name (hrpayro1l-system.com with a '1' instead of 'l'), creates a false sense of urgency, and asks you to click a suspicious link to update credentials - all classic phishing tactics."}
              </p>
            </div>
          </div>
        )}

        <div className="flex justify-end">
          {!hasSubmitted ? (
            <Button onClick={handleSubmit} disabled={!selectedOption}>
              Submit Answer
            </Button>
          ) : (
            <Button onClick={resetSimulation} variant={isCorrect ? "default" : "destructive"}>
              {isCorrect ? "Try Another Challenge" : "Try Again"}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

function ScamCallSimulation() {
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [hasSubmitted, setHasSubmitted] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)

  const handleSubmit = () => {
    if (!selectedOption) return
    setIsCorrect(selectedOption === "D")
    setHasSubmitted(true)
  }

  const resetSimulation = () => {
    setSelectedOption(null)
    setHasSubmitted(false)
    setIsCorrect(false)
  }

  return (
    <Card className="shadow-md">
      <CardHeader className="bg-orange-50 dark:bg-orange-950">
        <CardTitle className="flex items-center gap-2">
          <Image src="/images/hack-shield-logo.png" alt="Hack Shield Logo" width={24} height={24} />
          Scam Call Challenge
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="border rounded-md p-4 mb-6 bg-white">
          <div className="border-b pb-2 mb-3">
            <div>
              <strong>Caller:</strong> Mark from IT Department
            </div>
            <div>
              <strong>Recipient:</strong> HR Team Member
            </div>
            <div>
              <strong>Time:</strong> Yesterday, 4:15 PM
            </div>
          </div>
          <div className="text-sm">
            <strong>Caller:</strong> "Hello, this is Mark Wilson from the IT security team. Am I speaking with someone
            from HR?"
            <br />
            <br />
            <strong>Recipient:</strong> "Yes, this is HR. How can I help you?"
            <br />
            <br />
            <strong>Caller:</strong> "We're dealing with a critical security breach in our employee database. Our CEO
            has authorized an emergency protocol to secure all employee data immediately. I need you to send the latest
            employee onboarding documents and social security numbers to our secure backup email address:
            mark.wilson.secure@gmail.com."
            <br />
            <br />
            <strong>Recipient:</strong> "That sounds serious. I'm not sure if I'm authorized to share that information
            though."
            <br />
            <br />
            <strong>Caller:</strong> "I understand your concern, but this is coming directly from the executive team.
            The breach was detected 30 minutes ago, and we have a very short window to secure the data before potential
            exposure. If you don't send these documents within the next hour, we could face significant data loss and
            potential legal issues. I can give you my employee ID if that helps: ID 87542."
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-4">What makes this communication suspicious?</h3>

          <div className="space-y-2">
            <div className="flex items-center">
              <input
                type="radio"
                id="call-option-A"
                name="call-option"
                className="mr-2"
                checked={selectedOption === "A"}
                onChange={() => setSelectedOption("A")}
              />
              <label htmlFor="call-option-A">A: The request for sensitive data (SSNs) over an unofficial channel</label>
            </div>

            <div className="flex items-center">
              <input
                type="radio"
                id="call-option-B"
                name="call-option"
                className="mr-2"
                checked={selectedOption === "B"}
                onChange={() => setSelectedOption("B")}
              />
              <label htmlFor="call-option-B">B: The sense of urgency and pressure tactics</label>
            </div>

            <div className="flex items-center">
              <input
                type="radio"
                id="call-option-C"
                name="call-option"
                className="mr-2"
                checked={selectedOption === "C"}
                onChange={() => setSelectedOption("C")}
              />
              <label htmlFor="call-option-C">
                C: The use of a personal email address (gmail.com) for supposedly secure communications
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="radio"
                id="call-option-D"
                name="call-option"
                className="mr-2"
                checked={selectedOption === "D"}
                onChange={() => setSelectedOption("D")}
              />
              <label htmlFor="call-option-D">D: All of the above</label>
            </div>
          </div>
        </div>

        {hasSubmitted && (
          <div className={`p-4 rounded-md mb-4 ${isCorrect ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"}`}>
            <div className="flex items-start gap-2">
              {isCorrect ? (
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              ) : (
                <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
              )}
              <p>
                {isCorrect
                  ? "Great job! You correctly identified multiple red flags in this social engineering attempt. The caller is requesting highly sensitive information, creating false urgency, using intimidation tactics, and asking to send data to a personal email address - all signs of a scam."
                  : "Not quite. This call contains multiple red flags: requesting sensitive information (SSNs), creating false urgency, using intimidation tactics, and asking to send data to a personal email address - all signs of a social engineering attack."}
              </p>
            </div>
          </div>
        )}

        <div className="flex justify-end">
          {!hasSubmitted ? (
            <Button onClick={handleSubmit} disabled={!selectedOption}>
              Submit Answer
            </Button>
          ) : (
            <Button onClick={resetSimulation} variant={isCorrect ? "default" : "destructive"}>
              {isCorrect ? "Try Another Challenge" : "Try Again"}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
