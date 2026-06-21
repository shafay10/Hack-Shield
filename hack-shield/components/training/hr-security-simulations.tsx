"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { CheckCircle, AlertCircle, Mail, PhoneCall } from "lucide-react"

// Simulation data
const phishingSimulation = {
  title: "Suspicious Email Alert",
  description: "Review this email and identify the security concerns",
  emailContent: {
    from: "hr-payroll-update@hrpayro1l-system.com",
    to: "you@company.com",
    subject: "URGENT: Employee Benefits Portal Update Required",
    date: "Today, 10:23 AM",
    body: `Dear HR Team Member,

We have detected that your employee benefits portal requires an immediate security update. This is urgent and must be completed within 24 hours to avoid data loss.

Please click the link below to verify your account and update your credentials:

[Update Employee Benefits Portal Now]

If you have any questions, please do not reply to this email but contact us at support@hrpayro1l-system.com.

Thank you for your prompt attention to this matter.

Best regards,
HR Payroll System Support Team`,
  },
  question: "What security red flags can you identify in this email?",
  options: [
    { id: "A", text: "The sender's email domain is suspicious (hrpayro1l-system.com instead of hrpayroll-system.com)" },
    { id: "B", text: "There's an urgent request creating pressure to act quickly" },
    { id: "C", text: "There's a suspicious link asking for credential updates" },
    { id: "D", text: "All of the above" },
  ],
  correctAnswer: "D",
  feedback: {
    correct:
      "Excellent job! You correctly identified multiple red flags in this phishing attempt. The email uses a lookalike domain (note the '1' instead of 'l' in 'payro1l'), creates false urgency, and asks you to click a suspicious link to update credentials - all classic phishing tactics.",
    incorrect:
      "Not quite. This email contains multiple red flags: a lookalike domain name (hrpayro1l-system.com with a '1' instead of 'l'), creates a false sense of urgency, and asks you to click a suspicious link to update credentials - all classic phishing tactics.",
  },
}

const scamCallSimulation = {
  title: "Suspicious Call Transcript",
  description: "Review this call transcript and identify the security concerns",
  callContent: {
    caller: "Mark from IT Department",
    recipient: "HR Team Member",
    duration: "3:42",
    time: "Yesterday, 4:15 PM",
    transcript: `Caller: "Hello, this is Mark Wilson from the IT security team. Am I speaking with someone from HR?"

Recipient: "Yes, this is HR. How can I help you?"

Caller: "We're dealing with a critical security breach in our employee database. Our CEO has authorized an emergency protocol to secure all employee data immediately. I need you to send the latest employee onboarding documents and social security numbers to our secure backup email address: mark.wilson.secure@gmail.com."

Recipient: "That sounds serious. I'm not sure if I'm authorized to share that information though."

Caller: "I understand your concern, but this is coming directly from the executive team. The breach was detected 30 minutes ago, and we have a very short window to secure the data before potential exposure. If you don't send these documents within the next hour, we could face significant data loss and potential legal issues. I can give you my employee ID if that helps: ID 87542."

Recipient: "I'll need to check with my supervisor first."

Caller: "There's really no time for that. The executive team is in an emergency meeting right now dealing with this breach. They specifically asked me to collect this information urgently. If you delay this, I'll have to report it to the executive team."`,
  },
  question: "What makes this communication suspicious?",
  options: [
    { id: "A", text: "The request for sensitive data (SSNs) over an unofficial channel" },
    { id: "B", text: "The sense of urgency and pressure tactics" },
    { id: "C", text: "The use of a personal email address (gmail.com) for supposedly secure communications" },
    { id: "D", text: "All of the above" },
  ],
  correctAnswer: "D",
  feedback: {
    correct:
      "Great job! You correctly identified multiple red flags in this social engineering attempt. The caller is requesting highly sensitive information, creating false urgency, using intimidation tactics, and asking to send data to a personal email address - all signs of a scam.",
    incorrect:
      "Not quite. This call contains multiple red flags: requesting sensitive information (SSNs), creating false urgency, using intimidation tactics, and asking to send data to a personal email address - all signs of a social engineering attack.",
  },
}

export function HRSecuritySimulations() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <PhishingEmailSimulation simulation={phishingSimulation} />
      <ScamCallSimulation simulation={scamCallSimulation} />
    </div>
  )
}

function PhishingEmailSimulation({ simulation }: { simulation: typeof phishingSimulation }) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [hasSubmitted, setHasSubmitted] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [open, setOpen] = useState(false)

  const handleSubmit = () => {
    if (!selectedOption) return

    const correct = selectedOption === simulation.correctAnswer
    setIsCorrect(correct)
    setHasSubmitted(true)
  }

  const resetSimulation = () => {
    setSelectedOption(null)
    setHasSubmitted(false)
    setIsCorrect(false)
    setOpen(false)
  }

  return (
    <Card className="shadow-md">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950">
        <CardTitle className="flex items-center gap-2">
          <Mail className="h-5 w-5 text-blue-500" />
          {simulation.title}
        </CardTitle>
        <CardDescription>{simulation.description}</CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" className="w-full">
              Start Simulation
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Email Security Challenge</DialogTitle>
              <DialogDescription>Identify the security concerns in this email</DialogDescription>
            </DialogHeader>

            <div className="border rounded-md p-4 my-4 bg-white">
              <div className="border-b pb-2 mb-3">
                <div>
                  <strong>From:</strong> {simulation.emailContent.from}
                </div>
                <div>
                  <strong>To:</strong> {simulation.emailContent.to}
                </div>
                <div>
                  <strong>Subject:</strong> {simulation.emailContent.subject}
                </div>
                <div>
                  <strong>Date:</strong> {simulation.emailContent.date}
                </div>
              </div>
              <div className="whitespace-pre-line text-sm">{simulation.emailContent.body}</div>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium">{simulation.question}</h4>

              <RadioGroup value={selectedOption || ""} onValueChange={setSelectedOption}>
                {simulation.options.map((option) => (
                  <div key={option.id} className="flex items-start space-x-2 py-2">
                    <RadioGroupItem value={option.id} id={`option-${option.id}`} />
                    <Label htmlFor={`option-${option.id}`} className="font-normal">
                      {option.id}: {option.text}
                    </Label>
                  </div>
                ))}
              </RadioGroup>

              {hasSubmitted && (
                <div
                  className={`p-4 rounded-md ${isCorrect ? "bg-green-50 text-green-800 dark:bg-green-950 dark:text-green-200" : "bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-200"}`}
                >
                  <div className="flex items-start gap-2">
                    {isCorrect ? (
                      <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 mt-0.5" />
                    )}
                    <p>{isCorrect ? simulation.feedback.correct : simulation.feedback.incorrect}</p>
                  </div>
                </div>
              )}
            </div>

            <DialogFooter className="gap-2 sm:gap-0">
              {!hasSubmitted ? (
                <Button onClick={handleSubmit} disabled={!selectedOption}>
                  Submit Answer
                </Button>
              ) : (
                <Button onClick={resetSimulation}>{isCorrect ? "Complete" : "Try Again"}</Button>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <div className="mt-4 flex justify-between items-center">
          <div className="text-sm text-muted-foreground">Phishing Email Identification</div>
          {hasSubmitted && (
            <div
              className={`flex items-center gap-1 text-sm ${isCorrect ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}
            >
              {isCorrect ? (
                <>
                  <CheckCircle className="h-4 w-4" />
                  <span>Completed</span>
                </>
              ) : (
                <>
                  <AlertCircle className="h-4 w-4" />
                  <span>Try Again</span>
                </>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

function ScamCallSimulation({ simulation }: { simulation: typeof scamCallSimulation }) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [hasSubmitted, setHasSubmitted] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [open, setOpen] = useState(false)

  const handleSubmit = () => {
    if (!selectedOption) return

    const correct = selectedOption === simulation.correctAnswer
    setIsCorrect(correct)
    setHasSubmitted(true)
  }

  const resetSimulation = () => {
    setSelectedOption(null)
    setHasSubmitted(false)
    setIsCorrect(false)
    setOpen(false)
  }

  return (
    <Card className="shadow-md">
      <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950 dark:to-red-950">
        <CardTitle className="flex items-center gap-2">
          <PhoneCall className="h-5 w-5 text-orange-500" />
          {simulation.title}
        </CardTitle>
        <CardDescription>{simulation.description}</CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" className="w-full">
              Start Simulation
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Call Security Challenge</DialogTitle>
              <DialogDescription>Identify the security concerns in this call transcript</DialogDescription>
            </DialogHeader>

            <div className="border rounded-md p-4 my-4 bg-white">
              <div className="border-b pb-2 mb-3">
                <div>
                  <strong>Caller:</strong> {simulation.callContent.caller}
                </div>
                <div>
                  <strong>Recipient:</strong> {simulation.callContent.recipient}
                </div>
                <div>
                  <strong>Duration:</strong> {simulation.callContent.duration}
                </div>
                <div>
                  <strong>Time:</strong> {simulation.callContent.time}
                </div>
              </div>
              <div className="whitespace-pre-line text-sm">{simulation.callContent.transcript}</div>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium">{simulation.question}</h4>

              <RadioGroup value={selectedOption || ""} onValueChange={setSelectedOption}>
                {simulation.options.map((option) => (
                  <div key={option.id} className="flex items-start space-x-2 py-2">
                    <RadioGroupItem value={option.id} id={`call-option-${option.id}`} />
                    <Label htmlFor={`call-option-${option.id}`} className="font-normal">
                      {option.id}: {option.text}
                    </Label>
                  </div>
                ))}
              </RadioGroup>

              {hasSubmitted && (
                <div
                  className={`p-4 rounded-md ${isCorrect ? "bg-green-50 text-green-800 dark:bg-green-950 dark:text-green-200" : "bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-200"}`}
                >
                  <div className="flex items-start gap-2">
                    {isCorrect ? (
                      <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 mt-0.5" />
                    )}
                    <p>{isCorrect ? simulation.feedback.correct : simulation.feedback.incorrect}</p>
                  </div>
                </div>
              )}
            </div>

            <DialogFooter className="gap-2 sm:gap-0">
              {!hasSubmitted ? (
                <Button onClick={handleSubmit} disabled={!selectedOption}>
                  Submit Answer
                </Button>
              ) : (
                <Button onClick={resetSimulation}>{isCorrect ? "Complete" : "Try Again"}</Button>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <div className="mt-4 flex justify-between items-center">
          <div className="text-sm text-muted-foreground">Social Engineering Identification</div>
          {hasSubmitted && (
            <div
              className={`flex items-center gap-1 text-sm ${isCorrect ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}
            >
              {isCorrect ? (
                <>
                  <CheckCircle className="h-4 w-4" />
                  <span>Completed</span>
                </>
              ) : (
                <>
                  <AlertCircle className="h-4 w-4" />
                  <span>Try Again</span>
                </>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
