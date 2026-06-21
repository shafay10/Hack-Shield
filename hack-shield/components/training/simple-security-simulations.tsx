"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { CheckCircle, AlertCircle } from "lucide-react"
import Image from "next/image"
import { useUserProgress } from "@/contexts/user-progress-context"

export function SimpleSecuritySimulations() {
  const { recordCorrectAnswer } = useUserProgress()

  return (
    <div className="space-y-8">
      <PhishingSimulation onCorrectAnswer={recordCorrectAnswer} />
      <ScamCallSimulation onCorrectAnswer={recordCorrectAnswer} />
      <DirectDepositPhishingSimulation onCorrectAnswer={recordCorrectAnswer} />
      <CredentialHarvestingSimulation onCorrectAnswer={recordCorrectAnswer} />
    </div>
  )
}

function PhishingSimulation({ onCorrectAnswer }: { onCorrectAnswer: () => void }) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [hasSubmitted, setHasSubmitted] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [hasRecordedAnswer, setHasRecordedAnswer] = useState(false)

  const handleSubmit = () => {
    if (!selectedOption) return
    const correct = selectedOption === "D"
    setIsCorrect(correct)
    setHasSubmitted(true)

    // Record correct answer only once
    if (correct && !hasRecordedAnswer) {
      onCorrectAnswer()
      setHasRecordedAnswer(true)
    }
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
        <CardDescription>Identify the suspicious elements in this email</CardDescription>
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
                disabled={hasSubmitted}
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
                disabled={hasSubmitted}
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
                disabled={hasSubmitted}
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
                disabled={hasSubmitted}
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

function ScamCallSimulation({ onCorrectAnswer }: { onCorrectAnswer: () => void }) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [hasSubmitted, setHasSubmitted] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [hasRecordedAnswer, setHasRecordedAnswer] = useState(false)

  const handleSubmit = () => {
    if (!selectedOption) return
    const correct = selectedOption === "D"
    setIsCorrect(correct)
    setHasSubmitted(true)

    // Record correct answer only once
    if (correct && !hasRecordedAnswer) {
      onCorrectAnswer()
      setHasRecordedAnswer(true)
    }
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
        <CardDescription>Identify the suspicious elements in this call transcript</CardDescription>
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
                disabled={hasSubmitted}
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
                disabled={hasSubmitted}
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
                disabled={hasSubmitted}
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
                disabled={hasSubmitted}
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

function DirectDepositPhishingSimulation({ onCorrectAnswer }: { onCorrectAnswer: () => void }) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [hasSubmitted, setHasSubmitted] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [hasRecordedAnswer, setHasRecordedAnswer] = useState(false)

  const handleSubmit = () => {
    if (!selectedOption) return
    const correct = selectedOption === "D"
    setIsCorrect(correct)
    setHasSubmitted(true)

    // Record correct answer only once
    if (correct && !hasRecordedAnswer) {
      onCorrectAnswer()
      setHasRecordedAnswer(true)
    }
  }

  const resetSimulation = () => {
    setSelectedOption(null)
    setHasSubmitted(false)
    setIsCorrect(false)
  }

  return (
    <Card className="shadow-md">
      <CardHeader className="bg-red-50 dark:bg-red-950">
        <CardTitle className="flex items-center gap-2">
          <Image src="/images/hack-shield-logo.png" alt="Hack Shield Logo" width={24} height={24} />
          Direct Deposit Phishing Challenge
        </CardTitle>
        <CardDescription>Identify the suspicious elements in this email</CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        <div className="border rounded-md p-4 mb-6 bg-white">
          <div className="border-b pb-2 mb-3">
            <div>
              <strong>From:</strong> HR Support &lt;hr-support@company-info.net&gt;
            </div>
            <div>
              <strong>To:</strong> you@company.com
            </div>
            <div>
              <strong>Subject:</strong> Urgent - Update Your Direct Deposit Details
            </div>
            <div>
              <strong>Date:</strong> May 14, 2025 09:13 AM
            </div>
          </div>
          <div className="text-sm">
            Dear Employee,
            <br />
            <br />
            We have recently updated our payroll system and require all employees to confirm their direct deposit
            details. Please download and fill out the attached form and upload it at your earliest convenience:
            <br />
            <br />
            <span className="text-blue-600 underline cursor-pointer">[Download Payroll_Update_Form.exe]</span>
            <br />
            <br />
            Failure to comply within 24 hours may delay your salary disbursement.
            <br />
            <br />
            Sincerely,
            <br />
            HR Department
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-4">What security red flags can you identify in this email?</h3>

          <div className="space-y-2">
            <div className="flex items-center">
              <input
                type="radio"
                id="deposit-option-A"
                name="deposit-option"
                className="mr-2"
                checked={selectedOption === "A"}
                onChange={() => setSelectedOption("A")}
                disabled={hasSubmitted}
              />
              <label htmlFor="deposit-option-A">
                A: The sender's email domain is not from the company's official domain
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="radio"
                id="deposit-option-B"
                name="deposit-option"
                className="mr-2"
                checked={selectedOption === "B"}
                onChange={() => setSelectedOption("B")}
                disabled={hasSubmitted}
              />
              <label htmlFor="deposit-option-B">B: The attachment is an executable file (.exe), not a document</label>
            </div>

            <div className="flex items-center">
              <input
                type="radio"
                id="deposit-option-C"
                name="deposit-option"
                className="mr-2"
                checked={selectedOption === "C"}
                onChange={() => setSelectedOption("C")}
                disabled={hasSubmitted}
              />
              <label htmlFor="deposit-option-C">C: The email creates urgency with a threat of delayed payment</label>
            </div>

            <div className="flex items-center">
              <input
                type="radio"
                id="deposit-option-D"
                name="deposit-option"
                className="mr-2"
                checked={selectedOption === "D"}
                onChange={() => setSelectedOption("D")}
                disabled={hasSubmitted}
              />
              <label htmlFor="deposit-option-D">D: All of the above</label>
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
                  ? "Excellent job! You correctly identified all the red flags. This email is dangerous because: 1) It comes from a non-company domain (company-info.net), 2) It asks you to download an executable file which likely contains malware, and 3) It creates false urgency to pressure you into making a mistake."
                  : "Not quite. This email contains multiple red flags: it's from a non-company domain (company-info.net), it asks you to download an executable file (.exe) which likely contains malware, and it creates false urgency to pressure you into making a mistake."}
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

function CredentialHarvestingSimulation({ onCorrectAnswer }: { onCorrectAnswer: () => void }) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [hasSubmitted, setHasSubmitted] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [hasRecordedAnswer, setHasRecordedAnswer] = useState(false)

  const handleSubmit = () => {
    if (!selectedOption) return
    const correct = selectedOption === "D"
    setIsCorrect(correct)
    setHasSubmitted(true)

    // Record correct answer only once
    if (correct && !hasRecordedAnswer) {
      onCorrectAnswer()
      setHasRecordedAnswer(true)
    }
  }

  const resetSimulation = () => {
    setSelectedOption(null)
    setHasSubmitted(false)
    setIsCorrect(false)
  }

  return (
    <Card className="shadow-md">
      <CardHeader className="bg-purple-50 dark:bg-purple-950">
        <CardTitle className="flex items-center gap-2">
          <Image src="/images/hack-shield-logo.png" alt="Hack Shield Logo" width={24} height={24} />
          Credential Harvesting Challenge
        </CardTitle>
        <CardDescription>Identify the suspicious elements in this email</CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        <div className="border rounded-md p-4 mb-6 bg-white">
          <div className="border-b pb-2 mb-3">
            <div>
              <strong>From:</strong> IT Help Desk &lt;support@secure-tools.net&gt;
            </div>
            <div>
              <strong>To:</strong> you@company.com
            </div>
            <div>
              <strong>Subject:</strong> Mandatory System Update – Action Required
            </div>
            <div>
              <strong>Date:</strong> May 14, 2025 2:22 PM
            </div>
          </div>
          <div className="text-sm">
            Dear Team Member,
            <br />
            <br />
            We have recently deployed a critical update to our internal HR management system. To maintain access, all
            employees are required to log in and verify their credentials through the secure link below:
            <br />
            <br />👉 <span className="text-blue-600 underline cursor-pointer">[Verify Credentials]</span>{" "}
            (http://secure-portal.tools-login-update.net)
            <br />
            <br />
            Please note that failure to verify your account by <strong>end of day today</strong> will result in
            restricted access to payroll and HR tools.
            <br />
            <br />
            If you encounter any issues, contact the IT department immediately.
            <br />
            <br />
            Best regards,
            <br />
            IT Help Desk
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-4">What indicators suggest this is a phishing email?</h3>

          <div className="space-y-2">
            <div className="flex items-center">
              <input
                type="radio"
                id="credential-option-A"
                name="credential-option"
                className="mr-2"
                checked={selectedOption === "A"}
                onChange={() => setSelectedOption("A")}
                disabled={hasSubmitted}
              />
              <label htmlFor="credential-option-A">A: The sender email is not from the official company domain</label>
            </div>

            <div className="flex items-center">
              <input
                type="radio"
                id="credential-option-B"
                name="credential-option"
                className="mr-2"
                checked={selectedOption === "B"}
                onChange={() => setSelectedOption("B")}
                disabled={hasSubmitted}
              />
              <label htmlFor="credential-option-B">B: The link points to an unusual third-party domain</label>
            </div>

            <div className="flex items-center">
              <input
                type="radio"
                id="credential-option-C"
                name="credential-option"
                className="mr-2"
                checked={selectedOption === "C"}
                onChange={() => setSelectedOption("C")}
                disabled={hasSubmitted}
              />
              <label htmlFor="credential-option-C">C: The tone creates urgency without IT confirmation</label>
            </div>

            <div className="flex items-center">
              <input
                type="radio"
                id="credential-option-D"
                name="credential-option"
                className="mr-2"
                checked={selectedOption === "D"}
                onChange={() => setSelectedOption("D")}
                disabled={hasSubmitted}
              />
              <label htmlFor="credential-option-D">D: All of the above</label>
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
                  ? "Great job! You correctly identified all the phishing indicators. This email is trying to steal your credentials by: 1) Using a non-company email domain, 2) Linking to a suspicious website with a deceptive domain name, and 3) Creating false urgency to pressure you into acting without verification."
                  : "Not quite. This email contains multiple phishing indicators: it's from a non-company domain (secure-tools.net), it links to a suspicious website (secure-portal.tools-login-update.net), and it creates false urgency to pressure you into acting without proper verification."}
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
