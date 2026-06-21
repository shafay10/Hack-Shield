// Unique ID generator
const generateId = () => Math.random().toString(36).substring(2, 9)

export interface SimulationScenario {
  id: string
  department: string
  level: string
  title: string
  scenario: string
  options: string[]
  correct_answer: string
  explanation?: string
  xp_reward?: number
}

// Simulation scenarios data
const simulationScenarios: SimulationScenario[] = [
  {
    id: generateId(),
    department: "HR",
    level: "intermediate",
    title: "Compromised Resume Attachment",
    scenario:
      "You receive an email from a job applicant with a resume attachment labeled 'Resume_2024.exe'. The email uses professional language and references a real job posting from your site.",
    options: [
      "Download and open the file to review the applicant's credentials.",
      "Forward the email to the IT department for scanning.",
      "Reply asking the applicant to send the file in PDF format.",
      "Ignore the email if it looks suspicious.",
    ],
    correct_answer: "Forward the email to the IT department for scanning.",
    explanation:
      "Executable files (.exe) are high-risk attachments that could contain malware. The IT department has tools to safely analyze suspicious files without risking system compromise.",
    xp_reward: 75,
  },
  {
    id: generateId(),
    department: "HR",
    level: "hard",
    title: "Fake HR Survey with Credential Harvesting",
    scenario:
      "An email claims to be from the company's internal HR auditing team and invites you to complete a mandatory survey using your employee login credentials. The link redirects to a login page resembling the company portal.",
    options: [
      "Complete the survey quickly to comply with internal audit.",
      "Check the sender's domain and contact the HR head to verify.",
      "Forward it to colleagues to ensure you're not the only one receiving it.",
      "Ignore it since surveys are usually optional.",
    ],
    correct_answer: "Check the sender's domain and contact the HR head to verify.",
    explanation:
      "This is likely a phishing attempt to steal credentials. Always verify unexpected requests through official channels, especially when they ask for login information.",
    xp_reward: 100,
  },
  {
    id: generateId(),
    department: "Marketing",
    level: "intermediate",
    title: "Free Marketing Tool Trial – Credential Request",
    scenario:
      "A popular SEO tool offers a 'free premium upgrade' and asks you to log in using your company email to activate. The landing page looks identical to the real tool's login portal.",
    options: [
      "Enter your work credentials to claim the free trial.",
      "Open the page in incognito mode before entering credentials.",
      "Verify the offer on the official website directly.",
      "Send the login page to a colleague to check it for you.",
    ],
    correct_answer: "Verify the offer on the official website directly.",
    explanation:
      "This is likely a phishing site. Always access services by typing the URL directly or through bookmarks, not by clicking links in emails, especially for offers that seem too good to be true.",
    xp_reward: 75,
  },
  {
    id: generateId(),
    department: "Marketing",
    level: "hard",
    title: "Malicious Brand Partnership PDF",
    scenario:
      "You receive an enticing email offering a major influencer collaboration. It includes a PDF outlining deliverables and payout details. When opened, the PDF tries to run a macro that downloads a file in the background.",
    options: [
      "Enable macros to view the full proposal.",
      "Only open the file on your work desktop.",
      "Report the email to IT and don't open the attachment.",
      "Open the PDF but disable macros manually.",
    ],
    correct_answer: "Report the email to IT and don't open the attachment.",
    explanation:
      "PDFs with macros are a common attack vector. Never enable macros in documents from external sources, as they can execute malicious code on your system.",
    xp_reward: 100,
  },
  {
    id: generateId(),
    department: "IT",
    level: "intermediate",
    title: "Phishing Email Masquerading as Internal IT Alert",
    scenario:
      "You get an internal alert from 'IT Support' asking you to change your password due to a security breach. The link redirects to a cloned password reset portal with a minor typo in the domain name.",
    options: [
      "Click the link and change your password immediately.",
      "Verify the link by comparing it to official portals.",
      "Ignore it since it seems like spam.",
      "Forward the email to your personal account for safekeeping.",
    ],
    correct_answer: "Verify the link by comparing it to official portals.",
    explanation:
      "Always check URLs carefully. Phishing sites often use domains that look similar to legitimate ones but contain small typos or differences. Access password reset pages through official company portals.",
    xp_reward: 75,
  },
  {
    id: generateId(),
    department: "IT",
    level: "hard",
    title: "Backdoor Script Hidden in Code Contribution",
    scenario:
      "A new contributor submits a pull request to an internal open-source tool with seemingly helpful logging features. On inspection, there's a hidden script initiating a remote connection on execution.",
    options: [
      "Merge the code after testing the logging output.",
      "Ask the contributor for more clarification before merging.",
      "Run a static code analysis to inspect hidden scripts.",
      "Approve and deploy since it's a small change.",
    ],
    correct_answer: "Run a static code analysis to inspect hidden scripts.",
    explanation:
      "Code contributions should always be thoroughly reviewed for security issues. Static analysis tools can detect malicious code that might not be obvious during manual review or functional testing.",
    xp_reward: 100,
  },
  {
    id: generateId(),
    department: "Finance",
    level: "intermediate",
    title: "Invoice from Unknown Vendor",
    scenario:
      "You receive a professional-looking invoice from a vendor not listed in your ERP system, requesting immediate payment for 'overdue services'.",
    options: [
      "Initiate the payment to avoid penalties.",
      "Verify vendor details against internal vendor records.",
      "Reply asking for more context on the services.",
      "Escalate the email to your supervisor without review.",
    ],
    correct_answer: "Verify vendor details against internal vendor records.",
    explanation:
      "Fake invoices are a common financial scam. Always verify vendor information against your approved vendor list before processing any payments, especially for unfamiliar companies.",
    xp_reward: 75,
  },
  {
    id: generateId(),
    department: "Finance",
    level: "hard",
    title: "CEO Fraud Attempt (Business Email Compromise)",
    scenario:
      "You get an urgent request from what appears to be the CEO's email to process a wire transfer for an M&A deal. The email states confidentiality and uses familiar tone and phrases.",
    options: [
      "Transfer the funds to avoid delaying a key deal.",
      "Reply to confirm the transfer was approved.",
      "Call the CEO directly using a verified internal number.",
      "Forward it to the CFO for handling.",
    ],
    correct_answer: "Call the CEO directly using a verified internal number.",
    explanation:
      "This is a classic CEO fraud attempt. Always verify unusual financial requests through a different communication channel, especially when they're urgent or confidential. A quick phone call can prevent major financial losses.",
    xp_reward: 100,
  },
]

export class SimulationService {
  // Get all simulation scenarios
  static getAllScenarios(): SimulationScenario[] {
    return simulationScenarios
  }

  // Get scenarios by department
  static getScenariosByDepartment(department: string): SimulationScenario[] {
    return simulationScenarios.filter((scenario) => scenario.department.toLowerCase() === department.toLowerCase())
  }

  // Get scenarios by difficulty level
  static getScenariosByLevel(level: string): SimulationScenario[] {
    return simulationScenarios.filter((scenario) => scenario.level.toLowerCase() === level.toLowerCase())
  }

  // Get a specific scenario by ID
  static getScenarioById(id: string): SimulationScenario | undefined {
    return simulationScenarios.find((scenario) => scenario.id === id)
  }

  // For backward compatibility
  static getAllSimulations(): SimulationScenario[] {
    return this.getAllScenarios()
  }
}
