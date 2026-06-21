export interface Question {
  id: string
  department: "HR" | "IT" | "Finance" | "Marketing"
  question: string
  options: string[]
  correctAnswer: string
  explanation: string
  difficulty: "easy" | "medium" | "hard"
  xpReward: number
}

export const allQuestions: Question[] = [
  // HR Department Questions
  {
    id: "hr-1",
    department: "HR",
    "question": "What is phishing and how might it target HR employees?",
      "options": [
        "Sending automated holiday greetings",
        "Sending fake emails to extract employee data",
        "Reporting system errors to IT",
        "Sharing lunch menus via email"
      ],
      correctAnswer: "Sending fake emails to extract employee data",
    explanation:
      "Phishing is a cyberattack where fake emails are used to trick HR employees into revealing sensitive employee information.",
    difficulty: "easy",
    xpReward: 50,
  },
  {
    id: "hr-2",
    department: "HR",
    "question": "Why is it risky to open email attachments from unknown senders?",
      "options": [
        "They might be too large",
        "They may contain malware",
        "They could be unreadable",
        "They may be duplicates"
      ],
    correctAnswer:"They may contain malware",
    explanation:
      "Opening email attachments from unknown senders is risky because they may contain malware that can infect your system or steal data.",
    difficulty: "easy",
    xpReward: 50,
  },
  {
    id: "hr-3",
    department: "HR",
    "question": "What does \"social engineering\" mean in cybersecurity?",
      "options": [
        "Designing social media tools",
        "Using software to secure HR data",
        "Manipulating people to reveal confidential information",
        "Enhancing workplace collaboration"
      ],
    correctAnswer: "Manipulating people to reveal confidential information",
    explanation:
      "Social engineering in cybersecurity refers to manipulating people into revealing confidential information through deception or trickery.",
    difficulty: "easy",
    xpReward: 50,
  },
  {
    id: "hr-4",
    department: "HR",
   "question": "What is two-factor authentication (2FA)?",
      "options": [
        "Using a password twice",
        "Logging in from two devices",
        "Combining a password with another method of verification",
        "Using two usernames"
      ],
        correctAnswer: "Combining a password with another method of verification",
    explanation: "Two-factor authentication (2FA) adds security by combining a password with another method of verification, like a code or fingerprint.",
    difficulty: "easy",
    xpReward: 40,
  },
  {
    id: "hr-5",
    department: "HR",
    "question": "How often should passwords be updated?",
      "options": [
        "Never",
        "Every 5 years",
        "Regularly, such as every 60-90 days",
        "Once at account creation"
      ],
      correctAnswer: "Regularly, such as every 60-90 days",
    explanation:
      "Passwords should be updated regularly, such as every 60–90 days, to reduce the risk of unauthorized access from compromised credentials.",
    difficulty: "easy",
    xpReward: 40
  },
  {
    id: "hr-6",
    department: "HR",
    "question": "What should HR do if they receive an email claiming to be from the CEO asking for employee data?",
      "options": [
        "Send the data immediately",
        "Ignore the email",
        "Confirm the request through official channels before responding",
        "Post it on the company intranet"
      ],
      correctAnswer:"Confirm the request through official channels before responding",
    explanation:
      "HR should confirm the request through official channels before responding to avoid falling victim to impersonation or phishing attacks.",
    difficulty: "easy",
    xpReward: 70,
  },
  {
    id: "hr-7",
    department: "HR",
    "question": "What is the primary purpose of cybersecurity training for HR staff?",
      "options": [
        "Increase hiring efficiency",
        "Learn programming",
        "Prevent data leaks and cyberattacks",
        "Improve teamwork"
      ],
      correctAnswer:"Prevent data leaks and cyberattacks",
    explanation: "The primary purpose of cybersecurity training for HR staff is to prevent data leaks and cyberattacks by educating them on safe handling of sensitive information.",
    difficulty: "easy",
    xpReward: 60,
  },
  {
    id: "hr-8",
    department: "HR",
    "question": "What kind of threats does using public Wi-Fi pose to HR systems?",
      "options": [
        "Slow internet",
        "Risk of unauthorized access and data interception",
        "Reduced productivity",
        "High data usage"
      ],
      correctAnswer:"Risk of unauthorized access and data interception",
    explanation:
      "Using public Wi-Fi poses a risk of unauthorized access and data interception, making sensitive HR information vulnerable to cyberattacks.",
    difficulty: "medium",
    xpReward: 50,
  },
  {
    id: "hr-9",
    department: "HR",
    "question": "What is ransomware?",
      "options": [
        "A new HR tool",
        "A type of antivirus software",
        "Malicious software that locks data until payment is made",
        "A hiring service"
      ],
      correctAnswer:"Malicious software that locks data until payment is made",
    explanation:
      "Ransomware is malicious software that locks or encrypts data and demands payment to restore access.",
    difficulty: "easy",
    xpReward: 40,
  },
  {
    id: "hr-10",
    department: "HR",
    "question": "Why is using personal email for work risky?",
          "options": [
            "It’s harder to remember passwords",
            "It may not support attachments",
            "Personal emails are more vulnerable to attacks",
            "Company branding is better in official email"
          ],
          correctAnswer:"Personal emails are more vulnerable to attacks",
    explanation:
      "Using personal email for work is risky because personal emails are more vulnerable to attacks and lack enterprise-level security controls.",
    difficulty: "easy",
    xpReward: 60,
  },
      {id: "hr-11",
    department: "HR",
    "question": "What is the key difference between encryption and hashing?",
    "options": [
      "Encryption can be reversed; hashing cannot",
      "Hashing is more secure than encryption",
      "Encryption is only for passwords",
      "Hashing sends emails"
    ],
    correctAnswer:"Encryption can be reversed; hashing cannot",
    explanation:
      "The key difference is that encryption can be reversed to retrieve the original data, while hashing is a one-way process that cannot be undone.",
    difficulty: "easy",
    xpReward: 60,
  },
  {id: "hr-12",
    department: "HR",
    "question": "How can malware typically enter a computer?",
          "options": [
            "Only through software updates",
            "Through legitimate antivirus",
            "Via infected email attachments or unsafe websites",
            "Only through mobile phones"
          ],
          correctAnswer:"Via infected email attachments or unsafe websites",
    explanation:
      "Malware typically enters a computer via infected email attachments or unsafe websites that trick users into downloading harmful files.",
    difficulty: "easy",
    xpReward: 60,
  },
  {id: "hr-13",
    department: "HR",
    "question": "What is the purpose of antivirus software in HR systems?",
          "options": [
            "Making salary calculations",
            "Preventing unauthorized recruitment",
            "Detecting and removing malicious software",
            "Managing resumes"
          ],
          correctAnswer:"Detecting and removing malicious software",
    explanation:
      "The purpose of antivirus software in HR systems is to detect and remove malicious software that could compromise sensitive employee data.",
    difficulty: "easy",
    xpReward: 60,
  },
  {id: "hr-14",
    department: "HR",
    "question": "What is tailgating and how can HR prevent it?",
          "options": [
            "Parking lot celebrations; by hosting more",
            "Unauthorized person following an authorized person into a secure area; by reporting such incidents",
            "Bypassing antivirus software; by updating it",
            "Disabling software updates; by notifying IT"
          ],
          correctAnswer:"Unauthorized person following an authorized person into a secure area; by reporting such incidents",
    explanation:
      "Tailgating is when an unauthorized person follows an authorized individual into a secure area, and HR can help prevent it by reporting such incidents and promoting awareness.",
    difficulty: "easy",
    xpReward: 60,
  },
  {id: "hr-15",
    department: "HR",
    "question": "Which of the following is considered PII?",
          "options": [
            "Job descriptions",
            "Employee recognition notes",
            "Personally identifiable information (PII)",
            "Meeting invitations"
          ],
          correctAnswer:"Personally identifiable information (PII)",
    explanation:
      "Personally identifiable information (PII) includes data that can identify an individual, such as names, addresses, and social security numbers.",
    difficulty: "easy",
    xpReward: 60,
  },
  {id: "hr-16",
    department: "HR",
    "question": "What is GDPR?",
          "options": [
            "A payroll software for Europe",
            "A guideline for hiring",
            "A law regulating personal data protection, which HR must follow",
            "A resume formatting rule"
          ],
          correctAnswer:"A law regulating personal data protection, which HR must follow",
    explanation:
      "GDPR is a law that regulates personal data protection and sets rules HR must follow to ensure privacy and security.",
    difficulty: "easy",
    xpReward: 60,
  },
  {id: "hr-17",
    department: "HR",
    "question": "What is a potential outcome of a data breach?",
          "options": [
            "Regular HR policy update",
            "Loss of company documents",
            "Unauthorized access to confidential data",
            "HR audit report"
          ],
          correctAnswer:"Unauthorized access to confidential data",
    explanation:
      "A potential outcome of a data breach is unauthorized access to confidential data, which can lead to privacy violations and financial loss.",
    difficulty: "easy",
    xpReward: 60,
  },
  {id: "hr-18",
    department: "HR",
    "question": "What is spear phishing?",
          "options": [
            "It is harmless and always fake",
            "It targets specific individuals with personalized content",
            "It spreads through antivirus",
            "It is a form of hardware theft"
          ],
          correctAnswer:"It targets specific individuals with personalized content",
    explanation:
      "Spear phishing is a targeted cyberattack that uses personalized content to trick specific individuals into revealing sensitive information.",
    difficulty: "easy",
    xpReward: 60,
  },     
   {id: "hr-19",
    department: "HR",
   "question": "What is the safest way to share sensitive HR data?",
          "options": [
            "Via unencrypted email",
            "Through a password-protected file-sharing platform",
            "Through social media channels",
            "By posting it on the company’s website"
          ],
          correctAnswer:"Through a password-protected file-sharing platform",
    explanation:
      "The safest way to share sensitive HR data is through a password-protected file-sharing platform that ensures secure access and encryption.",
    difficulty: "easy",
    xpReward: 60,
  },
  {id: "hr-20",
    department: "HR",
    "question": "What should be done with old HR records?",
          "options": [
            "Throw them in the trash",
            "Shred the physical documents and securely erase digital files",
            "Store them in a safe drawer",
            "Pass them to another department"
          ],
          correctAnswer:"Shred the physical documents and securely erase digital files",
    explanation:
      "Old HR records should be shredded if physical and securely erased if digital to prevent unauthorized access and protect sensitive information.",
    difficulty: "easy",
    xpReward: 50,
  },
  {id: "hr-21",
    department: "HR",
    "question": "What is an example of identity theft in HR?",
          "options": [
            "Using fake names in job applications",
            "Misuse of employee information for fraudulent activities",
            "Rewriting employee resumes",
            "Sharing company secrets"
          ],
          correctAnswer:"Misuse of employee information for fraudulent activities",
    explanation:
      "Identity theft in HR occurs when employee information is misused for fraudulent activities like stealing money or accessing accounts illegally.",
    difficulty: "easy",
    xpReward: 50,
  },    
    {id: "hr-22",
    department: "HR",
    "question": "How can HR secure sensitive employee data?",
    "options": [
      "By giving all employees full access to data",
      "By using strong access control, monitoring, and audits",
      "By avoiding any security measures",
      "By allowing open access to all documents"
    ],
    correctAnswer:"By using strong access control, monitoring, and audits",
    explanation:
      "HR can secure sensitive employee data by implementing strong access controls, continuous monitoring, and regular audits to prevent unauthorized access.",
    difficulty: "easy",
    xpReward: 40,
  },
  {id: "hr-23",
    department: "HR",
    "question": "Why is it important to conduct a vulnerability assessment?",
          "options": [
            "To improve employee morale",
            "To check the compliance of HR software with regulations",
            "To find and fix security vulnerabilities in systems",
            "To train new HR employees"
          ],
          correctAnswer:"To find and fix security vulnerabilities in systems",
    explanation:
      "Conducting a vulnerability assessment is important to identify and fix security weaknesses in systems before they can be exploited by attackers.",
    difficulty: "easy",
    xpReward: 60,
  },     
   {id: "hr-24",
    department: "HR",
    "question": "What is the principle of least privilege?",
    "options": [
      "Employees can access everything they want",
      "Only authorized users can access the minimum necessary resources",
      "Admins have unlimited access to all data",
      "HR staff cannot access employee records"
    ],
    correctAnswer:"Only authorized users can access the minimum necessary resources",
    explanation:
      "The principle of least privilege means only authorized users are given the minimum access necessary to perform their job, reducing security risks.",
    difficulty: "easy",
    xpReward: 60,
  },
  {id: "hr-25",
    department: "HR",
    "question": "Why is storing passwords in browsers risky?",
          "options": [
            "It makes passwords easier to remember",
            "It can expose passwords to malicious software or unauthorized users",
            "It speeds up login times",
            "It prevents password theft"
          ],
          correctAnswer:"It can expose passwords to malicious software or unauthorized users",
    explanation:
      "Storing passwords in browsers is risky because it can expose them to malicious software or unauthorized users who gain access to the device.",
    difficulty: "easy",
    xpReward: 60,
  },
  {id: "hr-26",
    department: "HR",
    "question": "How often should HR undergo cybersecurity training?",
    "options": [
      "Once during onboarding",
      "Only when a cyber attack occurs",
      "Periodically, at least once a year",
      "Never, HR doesn't need training"
    ],
    correctAnswer:"Periodically, at least once a year",
    explanation:
      "HR should undergo cybersecurity training periodically, at least once a year, to stay updated on threats and best practices for protecting sensitive data.",
    difficulty: "easy",
    xpReward: 40,
  },
  {id: "hr-27",
    department: "HR",
    "question": "Why should HR staff lock their computers when away?",
          "options": [
            "To prevent colleagues from using it",
            "To keep personal data secure from unauthorized access",
            "To improve screen resolution",
            "To make the desk look tidy"
          ],
          correctAnswer:"To keep personal data secure from unauthorized access",
    explanation:
      "HR staff should lock their computers when away to keep personal and sensitive data secure from unauthorized access or misuse.",
    difficulty: "easy",
    xpReward: 60,
  },
  {id: "hr-28",
    department: "HR",
    "question": "Why are USB drives a cybersecurity risk?",
          "options": [
            "They can increase productivity",
            "They can introduce malware into the system",
            "They can be used to backup files legally",
            "They have no risk"
          ],
          correctAnswer:"They can introduce malware into the system",
    explanation:
      "USB drives are a cybersecurity risk because they can introduce malware into the system if infected or used improperly.",
    difficulty: "easy",
    xpReward: 50,
  },
  {id: "hr-29",
    department: "HR",
    "question": "When verifying suspicious HR emails, what should you check?",
          "options": [
            "The email signature",
            "The sender's email address and verify the request through official channels",
            "The email body text",
            "The attachment size"
          ],
          correctAnswer:"The sender's email address and verify the request through official channels",
    explanation:
      "When verifying suspicious HR emails, you should check the sender's email address and confirm the request through official channels to avoid falling for scams.",
    difficulty: "easy",
    xpReward: 60,
  },     
   {id: "hr-30",
    department: "HR",
    "question": "What should happen to system access after an employee leaves?",
    "options": [
      "Leave the access open for a week",
      "Immediately disable access upon termination",
      "Allow the ex-employee to keep access for future reference",
      "Give access only to their personal email"
    ],
    correctAnswer:"Immediately disable access upon termination",
    explanation:
      "System access should be immediately disabled upon an employee's termination to prevent unauthorized access and protect company data.",
    difficulty: "easy",
    xpReward: 40,
  },
  {id: "hr-31",
    department: "HR",
    "question": "What should you do if you receive a suspicious link in a job application?",
    "options": [
      "Click the link to see where it leads",
      "Report the message and delete it",
      "Forward it to other HR employees",
      "Share the link with the recruiter"
    ],
    correctAnswer:"Report the message and delete it",
    explanation:
      "If you receive a suspicious link in a job application, you should report the message and delete it to avoid potential security threats.",
    difficulty: "easy",
    xpReward: 60,
  },
  {id: "hr-32",
    department: "HR",
    "question": "How should HR respond to a phishing report from an employee?",
    "options": [
      "Ignore the report",
      "Advise the employee to delete it and report to IT",
      "Forward the email to everyone in the company",
      "Respond to the email for clarification"
    ],
    correctAnswer:"Advise the employee to delete it and report to IT",
    explanation:
      "HR should advise the employee to delete the phishing email and report it to IT to ensure proper investigation and prevent further risk.",
    difficulty: "easy",
    xpReward:50,
  },
  {id: "hr-33",
    department: "HR",
    "question": "How can HR protect data during onboarding and offboarding?",
          "options": [
            "By not collecting any personal data",
            "By giving employees full access to all systems",
            "By controlling system access and conducting proper training during both processes",
            "By not monitoring employee activities"
          ],
          correctAnswer:"By controlling system access and conducting proper training during both processes",
    explanation:
      "HR can protect data during onboarding and offboarding by controlling system access and providing proper training to ensure security at all stages.",
    difficulty: "easy",
    xpReward: 60,
  },

  {id: "hr-34",
    department: "HR",
    "question": "If HR accidentally emails the wrong person with sensitive data, what should they do?",
          "options": [
            "Apologize to the recipient",
            "Contact the unintended recipient and ask for the document to be deleted",
            "Ignore it",
            "Forward the email to all employees"
          ],
          correctAnswer:"Contact the unintended recipient and ask for the document to be deleted",
    explanation:
      "If HR accidentally emails sensitive data to the wrong person, they should contact the unintended recipient immediately and request that the document be deleted to protect confidentiality.",
    difficulty: "easy",
    xpReward: 60,
  },
  {id: "hr-35",
    department: "HR",
    "question": "What is a cybersecurity risk of digital recruiting platforms?",
          "options": [
            "Resumes are stored in paper format",
            "Unauthorized access to sensitive candidate data",
            "Increased hiring speed",
            "No risks involved"
          ],
          correctAnswer:"Unauthorized access to sensitive candidate data",
    explanation:
      "A cybersecurity risk of digital recruiting platforms is unauthorized access to sensitive candidate data, which can lead to privacy breaches.",
    difficulty: "easy",
    xpReward: 60,
  },     
   {id: "hr-36",
    department: "HR",
    "question": "How can HR ensure secure storage of employee data?",
    "options": [
      "By using strong passwords, encryption, and access controls",
      "By giving all employees unrestricted access",
      "By storing all data on paper",
      "By disabling antivirus software"
    ],
    correctAnswer:"By using strong passwords, encryption, and access controls",
    explanation:
      "HR can ensure secure storage of employee data by using strong passwords, encryption, and access controls to protect against unauthorized access.",
    difficulty: "easy",
    xpReward: 40,
  },
  {id: "hr-37",
    department: "HR",
   "question": "Which of the following is a sign of a phishing email?",
          "options": [
            "Requests for personal information under urgency or disguised as legitimate requests",
            "Emails that look official and are sent by colleagues",
            "Requests for resumes from familiar sources",
            "Inquiries about job openings"
          ],
          correctAnswer:"Requests for personal information under urgency or disguised as legitimate requests",
    explanation:
      "A sign of a phishing email is urgent requests for personal information disguised as legitimate in order to trick recipients into revealing sensitive data.",
    difficulty: "easy",
    xpReward: 60,
  },

  {id: "hr-38",
    department: "HR",
    "question": "How can access to sensitive documents be secured?",
    "options": [
      "By giving all staff access",
      "By using proper authentication and access control mechanisms",
      "By relying on verbal confirmations",
      "By using open file-sharing systems"
    ],
    correctAnswer:"By using proper authentication and access control mechanisms",
    explanation:
      "Access to sensitive documents can be secured by using proper authentication and access control mechanisms to ensure only authorized personnel can view them.",
    difficulty: "easy",
    xpReward: 60,
  },
        {id: "hr-39",
    department: "HR",
    "question": "A vendor requests employee PII over email. How should HR respond?",
            "options": [
              "Send the requested data immediately",
              "Ask the vendor to send a written request and verify its legitimacy",
              "Ignore the email",
              "Share the PII with the vendor’s manager"
            ],
            correctAnswer:"Ask the vendor to send a written request and verify its legitimacy",
    explanation:"HR should ask the vendor to send a written request and verify its legitimacy before sharing any employee PII to ensure data protection.",
    difficulty: "easy",
    xpReward: 60,
  },
  {id: "hr-40",
    department: "HR",
    "question": "An employee tries to access salary records not assigned to them. What should HR do?",
            "options": [
              "Let the employee access it as they requested",
              "Report the attempt and investigate why it happened",
              "Ignore it since the employee is trusted",
              "Allow them to access the information temporarily"
            ],
            correctAnswer:"Report the attempt and investigate why it happened",
    explanation:
      "HR should report the unauthorized access attempt and investigate the reason to maintain data security and prevent breaches.",
    difficulty: "easy",
    xpReward: 40,
  },     
   {id: "hr-41",
    department: "HR",
    "question": "How can HR prevent unauthorized access during remote onboarding?",
    "options": [
      "By using secure video conferencing and encrypted document sharing",
      "By allowing the new employee to access everything online",
      "By using personal email accounts",
      "By using only unsecured Wi-Fi connections"
    ],
    correctAnswer:"By using secure video conferencing and encrypted document sharing",
    explanation:
      "HR can prevent unauthorized access during remote onboarding by using secure video conferencing and encrypted document sharing to protect sensitive information.",
    difficulty: "easy",
    xpReward: 60,
  },
  {id: "hr-42",
    department: "HR",
    "question": "Why is using a personal cloud drive for HR documents unsafe?",
    "options": [
      "It’s too easy to access",
      "Personal drives are not secured to company standards",
      "It saves money",
      "They allow faster sharing with others"
    ],
    correctAnswer:"Personal drives are not secured to company standards",
    explanation:"Personal cloud drives lack the security standards required to protect sensitive HR data.",
    difficulty: "easy",
    xpReward: 60,
  },
  {id: "hr-43",
    department: "HR",
    "question": "What controls can prevent data leaks in HR during remote work?",
            "options": [
              "By using open file-sharing services",
              "By enforcing encryption, secure file-sharing, and monitoring",
              "By giving employees unrestricted access to all data",
              "By using unencrypted communication channels"
            ],
            correctAnswer:"By enforcing encryption, secure file-sharing, and monitoring",
    explanation:
      "Encryption, secure file-sharing, and monitoring protect HR data from leaks during remote work.",
    difficulty: "easy",
    xpReward: 60,
  },

  {id: "hr-44",
    department: "HR",
    "question": "A job applicant sends an infected resume. What protocols should HR follow?",
            "options": [
              "Open the document and review it",
              "Forward the file to IT for scanning and inform the applicant",
              "Ignore the attachment and hire the applicant",
              "Reply asking them to send a different document"
            ],
            correctAnswer:"Forward the file to IT for scanning and inform the applicant",
    explanation:
      "HR should send the suspicious file to IT for scanning and notify the applicant to ensure safety.",
    difficulty: "easy",
    xpReward: 60,
  },

  {id: "hr-45",
    department: "HR",
    "question": "What role does access control play in HR data protection?",
    "options": [
      "It allows anyone to access the data",
      "It ensures that only authorized personnel can access sensitive information",
      "It makes the HR system easier to use",
      "It makes data available to all employees"
    ],
    correctAnswer:"It ensures that only authorized personnel can access sensitive information",
    explanation:
      "Access control restricts sensitive HR data to only authorized people, keeping information secure.",
    difficulty: "easy",
    xpReward: 40,
  },
  {id: "hr-46",
    department: "HR",
    "question": "An HR employee's credentials are leaked on the dark web. What should be done immediately?",
            "options": [
              "Do nothing and wait for issues to resolve",
              "Change the employee’s passwords and investigate the breach",
              "Ignore the situation",
              "Reassign the employee to a different department"
            ],
            correctAnswer:"Change the employee’s passwords and investigate the breach",
    explanation:
      "Immediately changing passwords and investigating helps prevent further unauthorized access and identify the breach source.",
    difficulty: "easy",
    xpReward: 60,
  },
  {id: "hr-47",
    department: "HR",
    "question": "Why should HR log all access to sensitive documents?",
            "options": [
              "To track the content of documents",
              "To ensure transparency and detect unauthorized access",
              "To share documents with the entire company",
              "To reduce the workload"
            ],
            correctAnswer:"To ensure transparency and detect unauthorized access",
    explanation:
      "Logging access helps monitor who views sensitive data, ensuring accountability and spotting unauthorized or suspicious activity.",
    difficulty: "easy",
    xpReward: 60,
  },
  {id: "hr-48",
    department: "HR",
    "question": "How can HR verify the legitimacy of an email requesting changes in bank account details?",
    "options": [
      "Ignore the email",
      "Confirm the request via other secure communication channels",
      "Reply to the email with a new request",
      "Forward it to IT for verification"
    ],
    correctAnswer:"Confirm the request via other secure communication channels",
    explanation:
      "Verifying through a secure channel (like a phone call) ensures the request is genuine and not a phishing attempt.",
    difficulty: "easy",
    xpReward: 60,
  },
  {id: "hr-49",
    department: "HR",
    "question": "What’s the risk of using shared accounts in the HR department?",
            "options": [
              "It allows better collaboration among staff",
              "It increases the chances of unauthorized access to sensitive data",
              "It speeds up data entry",
              "It avoids password issues"
            ],
            correctAnswer:"It increases the chances of unauthorized access to sensitive data",
    explanation:
      "Shared accounts make it difficult to track user actions and control access, increasing the risk of data breaches.",
    difficulty: "easy",
    xpReward: 50,
  },
  {id: "hr-50",
    department: "HR",
    "question": "How should HR deal with an employee who stores work data on their personal device?",
            "options": [
              "Let the employee continue without intervention",
              "Allow them to work from home without any restrictions",
              "Require the employee to store the data on company devices or secure cloud storage",
              "Ignore it as a minor issue"
            ],
            correctAnswer:"Require the employee to store the data on company devices or secure cloud storage",
    explanation:
      "Storing work data on personal devices poses security risks; using company-approved storage ensures data protection and compliance.",
    difficulty: "easy",
    xpReward: 60,
  },

  // IT Department Questions
  {
    id: "it-1",
    department: "IT",
    "question": "You receive an email from your CEO asking you to reset a password immediately. What should you do?",
    "options": [
      "Comply immediately since it's from the CEO",
      "Verify the email headers and contact the CEO directly via phone",
      "Send the password to the CEO's email",
      "Ask your team for help"
    ],
    correctAnswer: "Verify the email headers and contact the CEO directly via phone",
    explanation:
      "Such requests can be phishing attempts. Verifying through trusted channels ensures the request is legitimate and prevents unauthorized access.",
    difficulty: "easy",
    xpReward: 50,
  },
  {
    id: "it-2",
    department: "IT",
    "question": "While configuring a new firewall rule, what is a secure practice?",
    "options": [
      "Allow all traffic temporarily to test things faster",
      "Use 'deny all' by default and allow only what’s needed",
      "Disable logging to reduce performance load",
      "Share the configuration on forums for feedback"
    ],
    correctAnswer: "Use 'deny all' by default and allow only what’s needed",
    explanation:
      "Using a deny all  rule by default limits exposure by blocking all traffic except what's explicitly allowed, minimizing security risks.",
    difficulty: "easy",
    xpReward: 70,
  },
  {
    id: "it-3",
    department: "IT",
   "question": "You’re setting up a new system. Which is the most secure method?",
    "options": [
      "Use admin as the default user and password for quick setup",
      "Leave remote access open for faster troubleshooting",
      "Install only required software and configure least privilege access",
      "Skip updates to speed up the process"
    ],
    correctAnswer: "Install only required software and configure least privilege access",
    explanation:
      "Installing only required software and applying least privilege access limits potential vulnerabilities and ensures users can only access what they need, enhancing system security.",
    difficulty: "easy",
    xpReward: 40,
  },
  {
    id: "it-4",
    department: "IT",
    "question": "You receive a notification about an attempted login to your system from an unusual location. What should you do?",
    "options": [
      "Ignore it since it's a one-time event",
      "Immediately block the IP address and inform IT security",
      "Change the system password and proceed with normal operations",
      "Investigate further and contact the user to confirm the attempt"
    ],
    correctAnswer: "Immediately block the IP address and inform IT security",
    explanation:
      "Blocking the IP and alerting IT security helps prevent a potential breach and enables a prompt investigation to protect the system from unauthorized access.",
    difficulty: "easy",
    xpReward: 40,
  },
  {
    id: "it-5",
    department: "IT",
    "question": "A critical vulnerability is discovered in your server software. What is the best course of action?",
    "options": [
      "Wait until the end of the week to apply the patch",
      "Apply the patch immediately after testing it in a staging environment",
      "Disable the server temporarily until more information is available",
      "Ignore it until a more significant issue arises"
    ],
    correctAnswer: "Apply the patch immediately after testing it in a staging environment",
    explanation:
      "Testing the patch first ensures it won’t cause issues, then applying it quickly fixes the vulnerability to protect the server from attacks.",
    difficulty: "medium",
    xpReward: 50,
  },
  {
    id: "it-6",
    department: "IT",
    question: "What is the best way to protect against ransomware attacks?",
    options: [
      "Install antivirus software only",
      "Regular backups, security updates, and user training",
      "Disconnect from the internet",
      "Pay the ransom quickly if attacked",
    ],
    correctAnswer: "Regular backups, security updates, and user training",
    explanation:
      "A comprehensive approach including backups, keeping systems updated, and training users to recognize threats provides the best protection against ransomware.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "it-7",
    department: "IT",
    question: "What does GDPR primarily regulate?",
    options: [
      "Global Digital Payment Regulations",
      "General Data Protection Rules",
      "Protection of personal data and privacy in the EU",
      "Government Digital Protocol Requirements",
    ],
    correctAnswer: "Protection of personal data and privacy in the EU",
    explanation:
      "The General Data Protection Regulation (GDPR) is a regulation in EU law on data protection and privacy for all individuals within the European Union.",
    difficulty: "medium",
    xpReward: 50,
  },
  {
    id: "it-8",
    department: "IT",
    question: "Which of the following is a secure password practice?",
    options: [
      "Using the same password for multiple accounts",
      "Creating passwords based on personal information",
      "Using long passphrases with mixed character types",
      "Changing passwords every day",
    ],
    correctAnswer: "Using long passphrases with mixed character types",
    explanation:
      "Long passphrases with a mix of character types are more secure and easier to remember than short, complex passwords.",
    difficulty: "easy",
    xpReward: 40,
  },
  {
    id: "it-9",
    department: "IT",
    question: "What is the purpose of a VPN?",
    options: [
      "To speed up internet connection",
      "To provide a secure, encrypted connection over a less secure network",
      "To block all websites",
      "To store passwords securely",
    ],
    correctAnswer: "To provide a secure, encrypted connection over a less secure network",
    explanation:
      "VPNs (Virtual Private Networks) encrypt your internet connection to protect your privacy and security when using public networks.",
    difficulty: "medium",
    xpReward: 50,
  },
  {
    id: "it-10",
    department: "IT",
    question: "What is the principle of least privilege in cybersecurity?",
    options: [
      "Giving users the minimum levels of access necessary to perform their job functions",
      "Restricting all users to the same access level",
      "Providing all users with administrative access",
      "Allowing users to determine their own access levels",
    ],
    correctAnswer: "Giving users the minimum levels of access necessary to perform their job functions",
    explanation:
      "The principle of least privilege reduces the attack surface by ensuring users only have access to the resources they need for their specific roles.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "it-11",
    department: "IT",
    "question": "What is a key feature of a zero-trust security model?",
    "options": [
      "Trusting all devices within the internal network",
      "Allowing unlimited access to all users inside the organization",
      "Verifying every user and device, both inside and outside the network, before granting access",
      "Allowing external devices unrestricted access to the network"
    ],
    correctAnswer: "Verifying every user and device, both inside and outside the network, before granting access",
    explanation:
      "Zero-trust means never assuming trust; every user and device must be verified before access, regardless of their location.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "it-12",
    department: "IT",
    "question": "What is the purpose of a patch management system?",
    "options": [
      "To back up all your company data",
      "To ensure that all software updates and patches are applied to systems regularly",
      "To monitor user activity on company devices",
      "To prevent employees from accessing non-work-related websites"
    ],
    correctAnswer: "To ensure that all software updates and patches are applied to systems regularly",
    explanation:
      "A patch management system keeps software up-to-date by regularly applying updates and fixes to protect against security risks.",
    difficulty: "easy",
    xpReward: 60,
  },
  {
    id: "it-13",
    department: "IT",
   "question": "What is the most secure method for storing passwords?",
    "options": [
      "Write them down and store them in a safe place",
      "Use the same password across all systems for convenience",
      "Use a password manager to store and manage passwords securely",
      "Share passwords through unencrypted email for easy access"
    ],
    correctAnswer: "Use a password manager to store and manage passwords securely",
    explanation:
      "Using a password manager securely stores and encrypts passwords, making them easier to manage and much harder to steal.",
    difficulty: "easy",
    xpReward: 40,
  },
  {
    id: "it-14",
    department: "IT",
    "question": "You notice that an employee has not updated their software in months. What should you do?",
    "options": [
      "Do nothing, as it’s their responsibility",
      "Remind them to regularly update their software to avoid security risks",
      "Ignore the issue since it’s not urgent",
      "Remove their access to systems until the update is done"
    ],
    correctAnswer: "Remind them to regularly update their software to avoid security risks",
    explanation:
      "Regular updates fix security flaws—reminding employees helps protect systems from vulnerabilities.",
    difficulty: "easy",
    xpReward: 60,
  },
  {
    id: "it-15",
    department: "IT",
    "question": "A new employee has trouble logging into the company network. What’s the first step?",
    "options": [
      "Ignore the issue and let them figure it out",
      "Verify their credentials and ensure their account is active",
      "Immediately escalate the issue to HR",
      "Grant them temporary access without verifying credentials"
    ],
    correctAnswer: "Verify their credentials and ensure their account is active",
    explanation:
      "First, confirm the employee’s login details and that their account is properly set up to identify the issue quickly.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "it-16",
    department: "IT",
    "question": "Your organization is considering outsourcing its IT services. What is the first thing you should consider?",
    "options": [
      "The cost savings associated with outsourcing",
      "The security implications of handing over sensitive data to a third party",
      "Whether the outsourced company offers additional benefits",
      "Whether outsourcing is faster than handling it internally"
    ],
    correctAnswer: "The security implications of handing over sensitive data to a third party",   
    
     explanation:
      "TBefore outsourcing, it’s crucial to assess how securely the third party will handle your sensitive data to prevent breaches or misuse.",
      difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "it-17",
    department: "IT",
    "question": "What should you do if you suspect a colleague’s computer has been infected with malware?",
    "options": [
      "Leave it alone and let the employee resolve the issue",
      "Disconnect the computer from the network and inform the IT team",
      "Continue to use the computer and report the issue later",
      "Tell the colleague to fix it themselves"
    ],
    correctAnswer: "Disconnect the computer from the network and inform the IT team",
    explanation:
      "If you suspect malware, immediately disconnect the computer to stop the spread and alert IT so they can handle the issue safely.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "it-18",
    department: "IT",
    question: "You discover a vulnerability in a new software release that could expose user data. What do you do?",
    "options": [
      "Ignore the vulnerability and proceed with deployment",
      "Report the issue to the development team and work on a patch before release",
      "Deploy the software with a disclaimer to users about the vulnerability",
      "Disable the entire software and remove it from use"
    ],
    correctAnswer: "Report the issue to the development team and work on a patch before release",
    explanation:
      "The principle of least privilege reduces the attack surface by ensuring users only have access to the resources they need for their specific roles.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "it-19",
    department: "IT",
    "question": "You discover a vulnerability in a new software release that could expose user data. What do you do?",
    "options": [
      "Ignore the vulnerability and proceed with deployment",
      "Report the issue to the development team and work on a patch before release",
      "Deploy the software with a disclaimer to users about the vulnerability",
      "Disable the entire software and remove it from use"
    ],
    correctAnswer: "Report the issue to the development team and work by  a patch before release",
    explanation:
      "Reporting the vulnerability and fixing it before release protects users from data exposure and maintains software security and trust.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "it-20",
    department: "IT",
   "question": "What is the function of an access control list (ACL) in network security?",
    "options": [
      "To restrict physical access to network devices",
      "To manage permissions for different users on networked resources",
      "To prevent malware from entering the network",
      "To back up important network data regularly"
    ],
    correctAnswer: "To manage permissions for different users on networked resources",
    explanation:
      "An ACL defines which users or devices can access specific network resources, controlling permissions to enhance security.",
    difficulty: "medium",
    xpReward: 30,
  },
  {
    id: "it-21",
    department: "IT",
    "question": "What is the most secure way to dispose of old hard drives containing sensitive data?",
    "options": [
      "Format the drive and recycle it",
      "Physically destroy the drive to ensure data cannot be recovered",
      "Give the drive to a third party for disposal",
      "Throw the drive away in the trash"
    ],
    correctAnswer: "Physically destroy the drive to ensure data cannot be recovered",
    explanation:
      "Physically destroying the drive is the most secure method because it ensures that sensitive data cannot be recovered, even with advanced tools.",
    difficulty: "easy",
    xpReward: 40,
  },
  {
    id: "it-22",
    department: "IT",
    "question": "A colleague’s password has been compromised. What is your first action?",
    "options": [
      "Change the password immediately and investigate the breach",
      "Ignore the situation and let the colleague handle it",
      "Ask the colleague to share their new password",
      "Continue using the old password"
    ],
    correctAnswer: "Change the password immediately and investigate the breach",
    explanation:
      "Changing the password immediately helps prevent further unauthorized access, and investigating the breach helps identify how it happened to avoid future risks.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "it-23",
    department: "IT",
    "question": "What is the role of a Virtual Private Network (VPN) in securing remote access?",
    "options": [
      "To allow employees to connect to the internet without restrictions",
      "To encrypt traffic between remote devices and the company network",
      "To block external threats from entering the network",
      "To disable security measures for faster access"
    ],
    correctAnswer: "To encrypt traffic between remote devices and the company network",
    explanation:
      "A VPN encrypts the data sent between remote devices and the company network, protecting it from interception and ensuring secure remote access.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "it-24",
    department: "IT",
    "question": "You receive a suspicious email with a link. What should you do?",
    "options": [
      "Click the link to verify its safety",
      "Forward it to your IT security team and delete it",
      "Delete the email and forget about it",
      "Ignore the email and continue working"
    ],
    correctAnswer: "Forward it to your IT security team and delete it",
    explanation:
      "Forwarding the suspicious email to IT security allows them to investigate potential threats and protect the organization, while deleting it prevents accidental clicks.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "it-25",
    department: "IT",
    "question": "What is the importance of user training in cybersecurity?",
    "options": [
      "It teaches employees to recognize and avoid security threats",
      "It allows employees to bypass security measures",
      "It ensures employees focus only on productivity",
      "It has no impact on overall security"
    ],
    correctAnswer: "It teaches employees to recognize and avoid security threats",
    explanation:
      "User training helps employees identify phishing, malware, and other threats, reducing the risk of human error in cybersecurity.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "it-26",
    department: "IT",
    "question": "What is the best practice for ensuring secure cloud storage?",
    "options": [
      "Store everything in the cloud without encryption",
      "Use cloud services that offer strong encryption and access controls",
      "Share cloud credentials with all employees",
      "Rely solely on the cloud provider’s security measures without additional protection"
    ],
    correctAnswer: "Use cloud services that offer strong encryption and access controls",
    explanation:
      "Using cloud services with strong encryption and access controls ensures that sensitive data is protected both in transit and at rest. This limits access to authorized users and prevents data breaches.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "it-27",
    department: "IT",
    "question": "What does a sandbox environment provide for testing software?",
    "options": [
      "A real-world setup for accurate testing results",
      "An isolated environment that prevents malware from affecting the production systems",
      "A faster testing environment with fewer security restrictions",
      "A network of virtual machines for easier development"
    ],
    correctAnswer: "An isolated environment that prevents malware from affecting the production systems",
    explanation:
      "A sandbox is an isolated environment that safely tests software without risking production systems.",
    difficulty: "easy",
    xpReward: 60,
  },
  {
    id: "it-28",
    department: "IT",
    "question": "What is the benefit of regularly updating your operating system?",
    "options": [
      "To make the system more user-friendly",
      "To ensure it stays free from security vulnerabilities",
      "To speed up the system performance",
      "To add new unnecessary features"
    ],
    correctAnswer: "To ensure it stays free from security vulnerabilities",
    explanation:
      "Regular OS updates help fix security vulnerabilities and keep your system protected.",
    difficulty: "medium",
    xpReward: 60,
  },

  {
    id: "it-29",
    department: "IT",
    "question": "What is the best way to prevent unauthorized physical access to server rooms?",
    "options": [
      "Use security cameras and keep the door unlocked for easy access",
      "Require biometric authentication and access badges for all employees",
      "Allow any employee to enter the server room at any time",
      "Only monitor the physical space using security personnel"
    ],
    correctAnswer: "Require biometric authentication and access badges for all employees",
    explanation:
      "Using biometric authentication and access badges ensures only authorized employees can enter the server room, enhancing physical security.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "it-30",
    department: "IT",
    "question": "What should you do after discovering a security vulnerability in your company's website?",
    "options": [
      "Publicly disclose the vulnerability to warn other users",
      "Notify the web development team immediately and work on a fix",
      "Wait for a scheduled software update to address the issue",
      "Leave it unresolved if it’s not causing immediate damage"
    ],
    correctAnswer: "Notify the web development team immediately and work on a fix",
    explanation:
      "You should inform the web development team right away so they can fix the vulnerability quickly and protect the site.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "it-31",
    department: "IT",
   "question": "What is the role of an identity and access management (IAM) system?",
    "options": [
      "To manage the encryption of data across networks",
      "To ensure that only authorized users can access specific systems and data",
      "To monitor network traffic for security threats",
      "To control physical access to buildings and offices"
    ],
    correctAnswer: "To ensure that only authorized users can access specific systems and data",
    explanation:
      "An IAM system controls who can access systems and data, ensuring only authorized users get in.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "it-32",
    department: "IT",
   "question": "What’s the purpose of network traffic monitoring in cybersecurity?",
    "options": [
      "To prevent employees from using social media",
      "To detect unusual patterns that might indicate a security breach or attack",
      "To ensure fast and efficient data transfer",
      "To control access to online services for employees"
    ],
    correctAnswer: "To detect unusual patterns that might indicate a security breach or attack",
    explanation:
      "Network traffic monitoring helps spot unusual activity that could signal a security breach or attack.",
    difficulty: "easy",
    xpReward: 60,
  },
  {
    id: "it-33",
    department: "IT",
    "question": "What is an example of a 'zero-day' vulnerability?",
    "options": [
      "A vulnerability that has been known and patched for years",
      "A vulnerability that is discovered by hackers before the vendor is aware of it",
      "A vulnerability that is easy to fix and requires no special tools",
      "A vulnerability that affects only outdated software"
    ],
    correctAnswer: "A vulnerability that is discovered by hackers before the vendor is aware of it",
    explanation:
      "A zero-day vulnerability is one discovered by hackers before the vendor knows about it.",
    difficulty: "easy",
    xpReward: 60,
  },
  
  {
    id: "it-34",
    department: "IT",
   "question": "What is an essential component of endpoint security?",
    "options": [
      "Disabling network access for all mobile devices",
      "Installing antivirus and anti-malware software on all devices accessing the network",
      "Preventing employees from using mobile devices",
      "Keeping devices disconnected from the network entirely"
    ],
    correctAnswer: "Installing antivirus and anti-malware software on all devices accessing the network",
    explanation:
      "An essential component of endpoint security is installing antivirus and anti-malware software on all devices accessing the network.",
    difficulty: "easy",
    xpReward: 60,
  },
  
  {
    id: "it-35",
    department: "IT",
   "question": "What is a key principle of disaster recovery in IT security?",
    "options": [
      "To recover lost data without restoring the original systems",
      "To ensure the organization can quickly resume operations after a security breach or natural disaster",
      "To rebuild the network from scratch after an attack",
      "To wait until the problem resolves itself"
    ],
    correctAnswer: "To ensure the organization can quickly resume operations after a security breach or natural disaster",
    explanation:
      "To ensure the organization can quickly resume operations after a security breach or natural disaster.",
    difficulty: "easy",
    xpReward: 60,
  },
  
  {
    id: "it-36",
    department: "IT",
    "question": "What is one of the key risks of using outdated software?",
    "options": [
      "Increased system speed",
      "Security vulnerabilities that can be exploited by attackers",
      "Enhanced compatibility with new software",
      "More efficient resource usage"
    ],
    correctAnswer: "Security vulnerabilities that can be exploited by attackers",
    explanation:
      "Security vulnerabilities that can be exploited by attackers.",
    difficulty: "easy",
    xpReward: 60,
  },
  
  {
    id: "it-36",
    department: "IT",
    "question": "What is the main goal of a penetration test?",
    "options": [
      "To assess the physical security of company buildings",
      "To identify and exploit vulnerabilities in a network or system to evaluate its security defenses",
      "To educate employees about potential security risks",
      "To deploy new security technologies within the company"
    ],
    correctAnswer: "To identify and exploit vulnerabilities in a network or system to evaluate its security defenses",
    explanation:
      "To identify and exploit vulnerabilities in a network or system to evaluate its security defenses.",
    difficulty: "easy",
    xpReward: 60,
  },
  
  {
    id: "it-37",
    department: "IT",
    "question": "What should an IT team do if it detects unusual outbound traffic?",
    "options": [
      "Ignore it as it’s likely normal activity",
      "Investigate the traffic immediately to determine if it’s related to a data breach or malware",
      "Block all outgoing traffic temporarily to prevent further harm",
      "Assume it’s related to routine backup processes"
    ],
    correctAnswer: "Investigate the traffic immediately to determine if it’s related to a data breach or malware",
    explanation:
      "Investigate unusual outbound traffic right away to quickly identify and stop potential security threats.",
    difficulty: "easy",
    xpReward: 60,
  },
  
  {
    id: "it-38",
    department: "IT",
    "question": "What is a key element of a strong cybersecurity policy?",
    "options": [
      "Not allowing any access to the network",
      "Clear guidelines on acceptable usage, security procedures, and employee responsibilities",
      "Regularly changing the policy for every new system implemented",
      "Only using physical security measures like locks and badges"
    ],
    correctAnswer: "Clear guidelines on acceptable usage, security procedures, and employee responsibilities",
    explanation:
      "A strong cybersecurity policy clearly defines acceptable use, security rules, and employee duties.",
    difficulty: "easy",
    xpReward: 60,
  },
  
  {
    id: "it-39",
    department: "IT",
   "question": "What is a common consequence of a successful ransomware attack?",
    "options": [
      "Loss of access to data until a ransom is paid",
      "Deletion of all files on the infected systems",
      "Complete breakdown of the network",
      "Unauthorized access to the system by external attackers"
    ],
    correctAnswer: "Loss of access to data until a ransom is paid",
    explanation:
      "A ransomware attack typically blocks access to data until the ransom is paid.",
    difficulty: "easy",
    xpReward: 60,
  },
  
  {
    id: "it-40",
    department: "IT",
    "question": "What is the best way to ensure secure remote access to the company network?",
    "options": [
      "Use unencrypted communication methods for convenience",
      "Require employees to connect to the network using VPNs with strong encryption",
      "Allow access to the network from any device without restrictions",
      "Allow remote access only during working hours"
    ],
    correctAnswer: "Require employees to connect to the network using VPNs with strong encryption",
    explanation:
      "Using VPNs with strong encryption ensures secure remote connections to the company network.",
    difficulty: "easy",
    xpReward: 60,
  },
  
  {
    id: "it-41",
    department: "IT",
    "question": "What is the primary goal of network segmentation in cybersecurity?",
    "options": [
      "To increase network speed",
      "To make the network easier to manage",
      "To limit the spread of security breaches and contain threats",
      "To allow all departments to have unrestricted access to the network"
    ],
    correctAnswer: "To limit the spread of security breaches and contain threats",
    explanation:
      "Network segmentation limits breaches by isolating parts of the network to contain threats.",
    difficulty: "easy",
    xpReward: 60,
  },
  
  {
    id: "it-42",
    department: "IT",
    "question": "What is a vulnerability assessment?",
    "options": [
      "A process of identifying, evaluating, and mitigating potential security weaknesses in a system",
      "A method of scanning for malware infections",
      "A technique for encrypting data",
      "A security measure for preventing unauthorized access to the network"
    ],
    correctAnswer: "A process of identifying, evaluating, and mitigating potential security weaknesses in a system",
    explanation:
      "A vulnerability assessment identifies and evaluates security weaknesses to reduce risks.",
    difficulty: "easy",
    xpReward: 60,
  },
  
  {
    id: "it-43",
    department: "IT",
   "question": "Which of the following is an example of physical security?",
    "options": [
      "Installing firewalls on servers",
      "Limiting access to buildings and server rooms using locks and security badges",
      "Encrypting emails",
      "Installing antivirus software on devices"
    ],
    correctAnswer: "Limiting access to buildings and server rooms using locks and security badges",
    explanation:
      "Physical security controls access to buildings and sensitive areas using locks and badges.",
    difficulty: "easy",
    xpReward: 60,
  },
  
  {
    id: "it-32",
    department: "IT",

    "question": "What is the purpose of a honeypot in cybersecurity?",
    "options": [
      "To provide a real environment for attackers to exploit and learn from",
      "To attract attackers by mimicking vulnerable systems, allowing defenders to study their behavior",
      "To store sensitive data in an isolated network",
      "To automatically block any unauthorized access"
    ],
    correctAnswer: "To attract attackers by mimicking vulnerable systems, allowing defenders to study their behavior",
    explanation:
      "A honeypot lures attackers with fake systems to monitor and analyze their tactics.",
    difficulty: "easy",
    xpReward: 60,
  },
  
  {
    id: "it-44",
    department: "IT",
   "question": "What is the first step in securing a company’s network?",
    "options": [
      "Implement strong firewalls and network segmentation",
      "Block access to all devices on the network",
      "Conduct an internal audit of the entire network’s performance",
      "Begin monitoring network traffic for anomalies"
    ],
    correctAnswer: "Implement strong firewalls and network segmentation",
    explanation:
      "Strong firewalls and segmentation create basic barriers to protect and control network access.",
    difficulty: "easy",
    xpReward: 60,
  },
  
    {
    id: "it-45",
    department: "IT",
    "question": "What should you do if you discover a security vulnerability in a system you manage?",
    "options": [
      "Report it to the IT department and attempt to fix it immediately",
      "Ignore it if the system is working fine",
      "Notify users about the vulnerability and ask them to avoid the system",
      "Document it and wait for a scheduled security review"
    ],
    correctAnswer: "Report it to the IT department and attempt to fix it immediately",
    explanation:
      "Report the vulnerability promptly and fix it to prevent potential security breaches.",
    difficulty: "easy",
    xpReward: 60,
  },
  
  {
    id: "it-46",
    department: "IT",
    "question": "What is the primary function of a public key infrastructure (PKI)?",
    "options": [
      "To store data on remote servers",
      "To manage digital certificates and encryption keys for secure communications",
      "To monitor network traffic for malicious activity",
      "To prevent unauthorized access to physical devices"
    ],
    correctAnswer: "To manage digital certificates and encryption keys for secure communications",
    explanation:
      "PKI manages digital certificates and encryption keys to enable secure communication.",
    difficulty: "easy",
    xpReward: 60,
  },
  
  {
    id: "it-32",
    department: "IT",
    "question": "What is the purpose of multi-factor authentication (MFA)?",
    "options": [
      "To make the login process easier for users",
      "To add an additional layer of security by requiring multiple forms of verification",
      "To increase login times and slow down access",
      "To prevent hackers from accessing personal data"
    ],
    correctAnswer: "To add an additional layer of security by requiring multiple forms of verification",
    explanation:
      "MFA adds extra security by requiring multiple ways to verify a user's identity.",
    difficulty: "medium",
    xpReward: 60,
  },
  

  {
    id: "it-48",
    department: "IT",
"question": "You find an unsecured Wi-Fi network in your organization. What do you do?",
    "options": [
      "Ignore it and continue working",
      "Immediately secure the network with a strong password and encryption",
      "Disable the network entirely",
      "Allow everyone to use the network without restrictions"
    ],
    correctAnswer: "Immediately secure the network with a strong password and encryption",
    explanation:
      "Secure the Wi-Fi immediately with a strong password and encryption to prevent unauthorized access.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "it-49",
    department: "IT",
"question": "What is the most effective way to prevent a man-in-the-middle attack?",
    "options": [
      "Use encryption protocols such as HTTPS and SSL/TLS",
      "Allow only local access to the network",
      "Disable all communications outside the office",
      "Monitor network traffic for anomalies"
    ],
    correctAnswer: "Use encryption protocols such as HTTPS and SSL/TLS",
    explanation:
      "Use strong encryption like HTTPS and SSL/TLS to protect data from interception.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "it-50",
    department: "IT",
"question": "What is the difference between a virus and a worm in cybersecurity?",
    "options": [
      "A virus needs a host program to spread, while a worm can spread independently",
      "A worm requires human intervention to spread, while a virus spreads automatically",
      "A virus is more dangerous than a worm",
      "There is no difference between a virus and a worm"
    ],
    correctAnswer: "A virus needs a host program to spread, while a worm can spread independently",
    explanation:
      "A virus attaches to a host program to spread, while a worm spreads on its own without a host.",
    difficulty: "medium",
    xpReward: 60,
  },
  
  



  // Finance Department Questions
  {
    id: "finance-1",
    department: "Finance",
    question: "What is the most common type of attack targeting financial departments?",
    options: ["DDoS attacks", "Business Email Compromise (BEC)", "SQL injection", "Cross-site scripting"],
    correctAnswer: "Business Email Compromise (BEC)",
    explanation:
      "BEC attacks specifically target finance departments with sophisticated email spoofing to trick employees into making fraudulent wire transfers.",
    difficulty: "medium",
    xpReward: 60,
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
    correctAnswer: "Verify requests through a different communication channel",
    explanation:
      "Using a different communication channel (like phone or in-person) to verify wire transfer requests helps prevent BEC fraud.",
    difficulty: "medium",
    xpReward: 60,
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
    correctAnswer: "Changed banking details with urgent payment requests",
    explanation:
      "Sudden changes to banking details combined with urgency is a classic sign of financial fraud attempts.",
    difficulty: "medium",
    xpReward: 50,
  },
  {
    id: "finance-4",
    department: "Finance",
    question: "Which of the following is the most secure way to handle credit card information?",
    options: [
      "Store in an encrypted spreadsheet",
      "Use a PCI-DSS compliant payment processor",
      "Keep physical copies in a locked cabinet",
      "Save in a password-protected document",
    ],
    correctAnswer: "Use a PCI-DSS compliant payment processor",
    explanation:
      "PCI-DSS compliant processors handle card data securely according to industry standards, reducing your liability and security risks.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "finance-5",
    department: "Finance",
    question: "What is the best practice for securing financial documents?",
    options: [
      "Email encryption",
      "Strong passwords",
      "Multi-layered security approach including encryption, access controls, and audit trails",
      "Regular backups",
    ],
    correctAnswer: "Multi-layered security approach including encryption, access controls, and audit trails",
    explanation: "A comprehensive approach provides the strongest protection for sensitive financial information.",
    difficulty: "hard",
    xpReward: 70,
  },
  {
    id: "finance-6",
    department: "Finance",
    question: "Which of the following is NOT a secure practice for online banking?",
    options: [
      "Using multi-factor authentication",
      "Logging in from public computers",
      "Regularly monitoring account activity",
      "Using strong, unique passwords",
    ],
    correctAnswer: "Logging in from public computers",
    explanation:
      "Public computers may have keyloggers or other malware that can capture login credentials and financial information.",
    difficulty: "easy",
    xpReward: 40,
  },
  {
    id: "finance-7",
    department: "Finance",
    question: "What is the primary purpose of financial data encryption?",
    options: [
      "To make data transfer faster",
      "To reduce storage space",
      "To protect data confidentiality and integrity",
      "To comply with tax regulations",
    ],
    correctAnswer: "To protect data confidentiality and integrity",
    explanation:
      "Encryption ensures that financial data remains confidential and cannot be altered without detection, even if unauthorized access occurs.",
    difficulty: "medium",
    xpReward: 50,
  },
  {
    id: "finance-8",
    department: "Finance",
    question: "Which of the following is a red flag for invoice fraud?",
    options: [
      "Invoices from long-term vendors",
      "Invoices with detailed descriptions",
      "Invoices with rounded dollar amounts and vague descriptions",
      "Invoices with tax calculations",
    ],
    correctAnswer: "Invoices with rounded dollar amounts and vague descriptions",
    explanation:
      "Fraudulent invoices often use round numbers and lack specific details that would be present in legitimate invoices.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "finance-9",
    department: "Finance",
    question: "What is the most secure way to dispose of financial documents?",
    options: ["Recycling bin", "Cross-cut shredding", "Regular trash", "Burning"],
    correctAnswer: "Cross-cut shredding",
    explanation:
      "Cross-cut shredding makes document reconstruction extremely difficult, protecting sensitive financial information from unauthorized access.",
    difficulty: "easy",
    xpReward: 40,
  },
  {
    id: "finance-10",
    department: "Finance",
    question: "Which security measure is most important for financial transaction systems?",
    options: ["Regular security audits", "Employee background checks", "Physical security", "All of the above"],
    correctAnswer: "All of the above",
    explanation:
      "Financial transaction systems require comprehensive security including regular audits, trusted personnel, and physical security measures.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "finance-11",
    department: "Finance",
    "question": "What is a financial data breach?",
    "options": [
        " Unauthorized access to financial records or transactions",
        " A legal procedure for handling financial transactions",
        " A method to secure sensitive financial data",
        " The process of closing financial accounts"
    ],
    correctAnswer: "Unauthorized access to financial records or transactions",
    explanation:
      "Unauthorized access to sensitive financial information or transactions.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "finance-2",
    department: "Finance",
    "question": "Which of the following is a type of cyberattack commonly targeted at financial institutions?",
        "options": [
            "Phishing",
            " SQL injection",
            " Ransomware",
            " All of the above"
        ],
        correctAnswer: " All of the above",
    explanation:
      "Includes phishing, SQL injection, and ransomware attacks targeting financial institutions.",
    difficulty: "easy",
    xpReward: 30,
  },
  {
    id: "finance-13",
    department: "Finance",
   "question": "Why is it important for finance teams to implement multi-factor authentication (MF?",
        "options": [
            " To speed up login processes",
            " To reduce the risk of unauthorized access to financial systems",
            " To minimize system downtime",
            " To prevent phishing attacks"
        ],
        correctAnswer: " To reduce the risk of unauthorized access to financial systems",
    explanation:
      "It reduces unauthorized access risk by requiring multiple verification steps.",
    difficulty: "hard",
    xpReward: 70,
  },
  {
    id: "finance-14",
    department: "Finance",
    "question": "What is the risk of using unencrypted communication channels for financial transactions?",
    "options": [
        " Increased operational efficiency",
        " Potential interception of sensitive financial data",
        " Enhanced security",
        " Faster transactions"
    ],
    correctAnswer: " Potential interception of sensitive financial data",
    explanation:
      "Unencrypted channels risk sensitive financial data being intercepted by attackers.",
    difficulty: "easy",
    xpReward: 30,
  },
  {
    id: "finance-15",
    department: "Finance",
    "question": "How can an organization protect its financial systems from ransomware attacks?",
        "options": [
            " Implementing strong backup and recovery systems",
            " Ensuring that all employees use weak passwords",
            " Allowing unrestricted access to external devices",
            " Ignoring network traffic monitoring"
        ],
        correctAnswer: " Implementing strong backup and recovery systems",
    explanation:
      "Strong backup and recovery systems help restore data if ransomware encrypts financial systems.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "finance-16",
    department: "Finance",
    "question": "Which file type is most dangerous if received unexpectedly via email?",
        "options": [
            " .docx",
            " .xlsx",
            " .exe",
            " .pdf"
        ],
        correctAnswer: " .exe",
    explanation:
      ".exe files can contain harmful programs and should be handled with caution.",
    difficulty: "easy",
    xpReward: 40,
  },
  {
    id: "finance-17",
    department: "Finance",
    "question": "Why is it risky to use the same password for both banking and social media?",
        "options": [
            " It’s more efficient",
            " Social media is more secure",
            " If one is compromised, the other is at risk too",
            " Banks encourage this"
        ],
        correctAnswer: " If one is compromised, the other is at risk too",
    explanation:
      "Using the same password means if one account is hacked, others can be easily accessed too.",
    difficulty: "easy",
    xpReward: 40,
  },
  {
    id: "finance-18",
    department: "Finance",
    "question": "How can mobile finance apps be secured?",
        "options": [
            " Always keeping them open",
            " Using biometric authentication and app-level encryption",
            " Turning off passcodes",
            " Using outdated versions"
        ],
        correctAnswer: " Using biometric authentication and app-level encryption",
    explanation:
      "Biometric authentication and encryption protect mobile finance apps from unauthorized access and data theft.",
    difficulty: "medium",
    xpReward: 50,
  },
  {
    id: "finance-19",
    department: "Finance",
    "question": "What is the first step after discovering a financial system compromise?",
        "options": [
            " Inform news media",
            " Shut down all systems",
            " Report immediately to the cybersecurity/IT team",
            " Try to fix it alone"
        ],
        correctAnswer: " Report immediately to the cybersecurity/IT team",
    explanation:
      "Reporting quickly to cybersecurity/IT ensures a coordinated and effective response to the compromise.",
    difficulty: "easy",
    xpReward: 40,
  },
  {
    id: "finance-20",
    department: "Finance",
    "question": "What is spear phishing?",
        "options": [
            " General phishing to large audiences",
            " Fake alerts on websites",
            " Highly targeted phishing aimed at specific individuals",
            " Searching for sensitive files"
        ],
        correctAnswer: " Highly targeted phishing aimed at specific individuals",
    explanation:
      "Spear phishing targets specific individuals with personalized deceptive messages to steal information.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "finance-21",
    department: "Finance",
    "question": "What can happen if financial passwords are written on sticky notes?",
    "options": [
        " They are easier to remember",
        " They may be seen and misused by unauthorized individuals",
        " Better team collaboration",
        " Automatic login improves"
    ],
    correctAnswer: " They may be seen and misused by unauthorized individuals",
    explanation:
      "Passwords on sticky notes can be seen and misused by unauthorized people.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "finance-22",
    department: "Finance",
    "question": "Which of these best describes a financial data breach?",
        "options": [
            " Delay in transaction",
            " A loss of financial data to unauthorized parties",
            " Incomplete spreadsheet",
            " Missing receipts"
        ],
        correctAnswer: " A loss of financial data to unauthorized parties",
    explanation:
      "A financial data breach means unauthorized parties access or steal financial data.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "finance-23",
    department: "Finance",
    "question": "Which of the following protects financial data stored in cloud systems?",
        "options": [
            " Using outdated apps",
            " Strong encryption and access control",
            " Turning off security settings",
            " Public file sharing"
        ],
        correctAnswer: " Strong encryption and access control",
    explanation:
      "Strong encryption and access control protect financial data stored in cloud systems.",
    difficulty: "easy",
    xpReward: 60,
  },  {
    id: "finance-26",
    department: "Finance",
    "question": "How can a company detect anomalies in financial transactions?",
        "options": [
            " Manual observation",
            " Using anomaly detection algorithms or tools",
            " Guessing based on intuition",
            " Limiting file sizes"
        ],
        correctAnswer: " Using anomaly detection algorithms or tools",
    explanation:
      "Anomaly detection algorithms help companies identify unusual financial transactions automatically.",
    difficulty: "hard",
    xpReward: 80,
  },
  {
    id: "finance-27",
    department: "Finance",
    "question": "What kind of fraud involves redirecting vendor payments to an attacker?",
    "options": [
        " Payroll fraud",
        " Travel fraud",
        " Vendor impersonation fraud",
        " Tax fraud"
    ],
    correctAnswer: " Vendor impersonation fraud",
    explanation:
      "Vendor impersonation fraud redirects legitimate vendor payments to attackers' accounts.",
    difficulty: "easy",
    xpReward: 40,
  },
  {
    id: "finance-28",
    department: "Finance",
    "question": "Which financial systems component needs frequent patching to prevent exploits?",
        "options": [
            " Monitors",
            " Accounting software",
            " Desk phones",
            " Print drivers"
        ],
        correctAnswer: " Accounting software",
    explanation:
      "Accounting software needs frequent patching to fix security vulnerabilities and prevent exploits.",
    difficulty: "easy",
    xpReward: 40,
  },
  {
    id: "finance-29",
    department: "Finance",
    "question": "Which of the following is a high-risk financial action if done over email?",
    "options": [
        " Booking travel",
        " Paying invoices without verification",
        " Scheduling meetings",
        " Approving timesheets"
    ],
    correctAnswer: " Paying invoices without verification",
    explanation:
      "Paying invoices without verification over email risks fraud and unauthorized transactions.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "finance-30",
    department: "Finance",
    "question": "Which department is most affected by payroll fraud?",
        "options": [
            " Legal",
            " Finance",
            " Sales",
            " Marketing"
        ],
        correctAnswer: " Finance",
    explanation:
      "Payroll fraud mainly impacts the Finance department, which handles employee payments.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "finance-31",
    department: "Finance",
    "question": "Which cybersecurity practice helps protect from credential stuffing attacks?",
        "options": [
            " Using browser autofill",
            " Password reuse",
            " Enabling MFA (multi-factor authentication)",
            " Disabling firewalls"
        ],
        correctAnswer: " Enabling MFA (multi-factor authentication)",
    explanation:
      "Enabling MFA adds extra verification, blocking attackers even if passwords are stolen.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "finance-32",
    department: "Finance",
    "question": "What is one way to test a finance team’s response to cyber threats?",
    "options": [
        " By lowering password standards",
        " Running simulated phishing attacks",
        " Asking employees for feedback",
        " Sending malware"
    ],
    correctAnswer: " Running simulated phishing attacks",
    explanation:
      "Simulated phishing tests train employees to recognize and respond to real cyber threats.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "finance-33",
    department: "Finance",
    "question": "Why should finance staff avoid clicking links in emails from unknown senders?",
        "options": [
            " They may be fun",
            " They improve network speed",
            " They can lead to credential theft or malware installation",
            " They’re time-wasters"
        ],
        correctAnswer: " They can lead to credential theft or malware installation",
    explanation:
      "Clicking unknown links risks stealing credentials or installing malware.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "finance-34",
    department: "Finance",
   "question": "What is a strong policy to help prevent wire transfer fraud?",
        "options": [
            " Encouraging fast approvals",
            " Accepting email confirmations only",
            " Requiring verbal confirmation through secure channels",
            " Skipping confirmations for small amounts"
        ],
        correctAnswer: " Requiring verbal confirmation through secure channels",
    explanation:
      "Verbal confirmation through secure channels ensures wire transfers are authorized and reduces fraud risk.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "finance-35",
    department: "Finance",
    "question": "Which of the following is the best practice for securing sensitive spreadsheets?",
        "options": [
            " Leaving them open on your desktop",
            " Password-protecting and encrypting them",
            " Uploading to a public folder",
            " Sharing them via personal email"
        ],
        correctAnswer: " Password-protecting and encrypting them",
    explanation:
      "Password-protecting and encrypting sensitive spreadsheets helps prevent unauthorized access and data breaches.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "finance-36",
    department: "Finance",
    "question": "Why is financial data often targeted by hackers?",
        "options": [
            " For academic purposes",
            " It can be sold or used for fraud",
            " It's stored on secure servers",
            " It’s publicly available"
        ],
        correctAnswer: " It can be sold or used for fraud",
    explanation:
      "Financial data is valuable because it can be sold on the dark web or used directly for fraudulent activities.",
    difficulty: "hard",
    xpReward: 80,
  },

  {
    id: "finance-37",
    department: "Finance",
    "question": "What does GDPR stand for?",
        "options": [
            " General Department of Payment Records",
            " Government Data Protection Regulation",
            " General Data Protection Regulation",
            " Global Digital Privacy Rule"
        ],
        correctAnswer: " General Data Protection Regulation",
    explanation:
      "GDPR stands for General Data Protection Regulation, a law that governs data privacy and protection in the European Union.",
    difficulty: "easy",
    xpReward: 40,
  },
  {
    id: "finance-38",
    department: "Finance",
    "question": "What is a key principle of least privilege in financial access control?",
        "options": [
            " Everyone should have admin rights",
            " Users only get access to what they need to do their job",
            " Sharing credentials is encouraged",
            " Full access ensures better efficiency"
        ],
        correctAnswer: " Users only get access to what they need to do their job",
    explanation:
      "The principle of least privilege ensures that users have only the minimum access necessary to perform their duties, reducing the risk of accidental or intentional misuse of sensitive financial data.",
    difficulty: "easy",
    xpReward: 40,
  },
  {
    id: "finance-39",
    department: "Finance",
    "question": "Why is segregation of duties critical in financial cybersecurity?",
        "options": [
            " To avoid boredom",
            " To ensure no single person can complete a sensitive process alone",
            " To reduce printing",
            " To streamline decision-making"
        ],
        correctAnswer: " To ensure no single person can complete a sensitive process alone",
    explanation:
      "Segregation of duties is essential in financial cybersecurity to prevent fraud and errors by ensuring that no single individual has control over all aspects of a financial transaction.",
    difficulty: "hard",
    xpReward: 80,
  },
  {
    id: "finance-40",
    department: "Finance",
    "question": "What kind of attack tricks users into downloading malware disguised as invoices?",
        "options": [
            " Phishing",
            " Spoofing",
            " Trojan horse",
            " Logic bomb"
        ],
        correctAnswer: " Trojan horse",
    explanation:
      "A Trojan horse is a type of malware that disguises itself as a legitimate file (like an invoice) to trick users into downloading and executing it.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "finance-42",
    department: "Finance",
    "question": "Which of these is the safest way to authorize wire transfers?",
        "options": [
            " Based on a phone call alone",
            " Using a dual-approval system with secure credentials",
            " By sending a text message",
            " Based on verbal instruction only"
        ],
        correctAnswer: " Using a dual-approval system with secure credentials",
    explanation:
      "Using a dual-approval system with secure credentials ensures that wire transfers are authorized only after verification by multiple trusted individuals, reducing fraud risk.",
    difficulty: "easy",
    xpReward: 40,
  },
  {
    id: "finance-43",
    department: "Finance",
    "question": "What is the key benefit of using end-to-end encryption for financial transactions?",
        "options": [
            " Increased transaction speed",
            " Prevents third-party interception of sensitive financial data",
            " Reduces transaction costs",
            " Ensures easy access to transaction data"
        ],
        correctAnswer: " Prevents third-party interception of sensitive financial data",
    explanation:
      "End-to-end encryption ensures that only the sender and recipient can read the transaction data, effectively preventing third-party interception or tampering.",
    difficulty: "hard",
    xpReward: 80,
  },
  {
    id: "finance-44",
    department: "Finance",
    "question": "How can finance teams validate legitimate vendor email addresses?",
        "options": [
            " Ask via text",
            " Use DNS and SPF/DMARC records",
            " Forward the message to HR",
            " Reply to the email"
        ],
        correctAnswer: " Use DNS and SPF/DMARC records",
    explanation:
      "SPF (Sender Policy Framework) and DMARC (Domain-based Message Authentication, Reporting & Conformance) help verify if an email is genuinely from the claimed domain, protecting finance teams from spoofed vendor emails.",
    difficulty: "medium",
    xpReward: 60,
  },

  {
    id: "finance-45",
    department: "Finance",
    "question": "What is the best response if a finance employee receives a suspicious invoice email?",
        "options": [
            " Pay it to avoid delays",
            " Forward to IT/security team for verification",
            " Ask a colleague to check it",
            " Save it for later"
        ],
        correctAnswer: " Forward to IT/security team for verification",
    explanation:
      "PCI-DSS (Payment Card Industry Data Security Standard) specifically requires firms that handle credit card information to protect sensitive payment data and ensure privacy.",
    difficulty: "easy",
    xpReward: 40,
  },
  {
    id: "finance-46",
    department: "Finance",
    "question": "Why is USB device usage restricted in financial offices?",
        "options": [
            " They slow down computers",
            " They interfere with Wi-Fi",
            " They pose a risk of malware introduction",
            " They can drain batteries"
        ],
        correctAnswer: " They pose a risk of malware introduction",
    explanation:
      "USB devices are restricted because they can introduce malware into secure financial systems, risking data breaches and system compromise.",
    difficulty: "hard",
    xpReward: 80,
  },
  {
    id: "finance-47",
    department: "Finance",
    "question": "What should finance teams do if they detect unusual financial transactions in their system?",
        "options": [
            " Ignore the transactions if they seem minor",
            " Immediately report the suspicious transactions to the security team",
            " Attempt to reverse the transactions manually",
            " Continue processing transactions without interruption"
        ],
        correctAnswer: " Immediately report the suspicious transactions to the security team",
    explanation:
      "Finance teams should immediately report suspicious transactions to ensure timely investigation and prevent potential fraud or losses..",
    difficulty: "medium",
    xpReward: 60,
  },

  {
    id: "finance-48",
    department: "Finance",
    "question": "How can a financial institution prevent a DDoS attack from overwhelming its systems?",
        "options": [
            " Use traffic filtering and rate-limiting techniques",
            " Disable access for all external users",
            " Increase the number of employees in the IT department",
            " Ignore minor traffic spikes"
        ],
        correctAnswer: " Use traffic filtering and rate-limiting techniques",
    explanation:
      "Traffic filtering and rate-limiting help block or slow down malicious traffic, preventing system overload during a DDoS attack.",
    difficulty: "easy",
    xpReward: 40,
  },
  {
    id: "finance-49",
    department: "Finance",
    "question": "What is the main purpose of fraud detection systems in financial cybersecurity?",
        "options": [
            " To help customers make decisions",
            " To identify and prevent fraudulent financial activities",
            " To automate transaction processing",
            " To increase employee productivity"
        ],
        correctAnswer: " To identify and prevent fraudulent financial activities",
    explanation:
      "Fraud detection systems monitor transactions to spot and stop unauthorized or deceptive financial activities.",
    difficulty: "hard",
    xpReward: 80,
  },
  {
    id: "finance-50",
    department: "Finance",
        "question": "Which technique can help detect unusual patterns in financial transactions that might indicate fraud?",
        "options": [
            " Blockchain analysis",
            " Network throttling",
            " Behavioral analytics",
            " Hardware monitoring"
        ],
        correctAnswer: " Behavioral analytics",
    explanation:
      "Behavioral analytics analyzes transaction patterns to identify unusual or suspicious financial activities that may indicate fraud.",
    difficulty: "medium",
    xpReward: 60,
  },
  



  

  // Marketing Department Questions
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
    correctAnswer: "Compromised account credentials",
    explanation:
      "Compromised social media credentials can lead to brand damage, data theft, and malicious content being posted under your company's name.",
    difficulty: "easy",
    xpReward: 50,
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
    correctAnswer: "Collecting only necessary data and defining retention periods",
    explanation:
      "Data minimization and defined retention periods reduce risk exposure and comply with data protection regulations like GDPR.",
    difficulty: "easy",
    xpReward: 40,
  },
  {
    id: "marketing-3",
    department: "Marketing",
    question: "What security measure should be implemented for marketing landing pages that collect user information?",
    options: ["CAPTCHA only", "Password protection", "SSL/TLS encryption (HTTPS)", "IP address filtering"],
    correctAnswer: "SSL/TLS encryption (HTTPS)",
    explanation: "HTTPS encryption protects data submitted through forms from being intercepted in transit.",
    difficulty: "medium",
    xpReward: 50,
  },
  {
    id: "marketing-4",
    department: "Marketing",
    question: "Which of the following is a secure practice for managing marketing analytics data?",
    options: [
      "Sharing a single login among team members",
      "Using role-based access controls",
      "Storing customer PII with analytics data",
      "Keeping analytics dashboards publicly accessible",
    ],
    correctAnswer: "Using role-based access controls",
    explanation:
      "Role-based access controls ensure team members only have access to the specific analytics data they need for their job functions.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "marketing-5",
    department: "Marketing",
    question: "What is the most secure way to share access to marketing platforms with external agencies?",
    options: [
      "Email the login credentials",
      "Use a secure password manager with limited sharing",
      "Create a shared document with all passwords",
      "Text the credentials to the agency contact",
    ],
    correctAnswer: "Use a secure password manager with limited sharing",
    explanation:
      "Secure password managers allow controlled sharing of credentials without exposing the actual passwords and provide audit trails.",
    difficulty: "hard",
    xpReward: 80,
  },
  {
    id: "marketing-6",
    department: "Marketing",
    question: "Which of the following is NOT a security best practice for email marketing?",
    options: [
      "Implementing SPF, DKIM, and DMARC",
      "Regularly updating email marketing software",
      "Storing unencrypted email lists on local computers",
      "Using strong, unique passwords for email marketing platforms",
    ],
    correctAnswer: "Storing unencrypted email lists on local computers",
    explanation:
      "Email lists contain personal data and should be encrypted and stored securely to prevent unauthorized access and data breaches.",
    difficulty: "medium",
    xpReward: 50,
  },
  {
    id: "marketing-7",
    department: "Marketing",
    question: "What is the primary security concern with using URL shorteners in marketing campaigns?",
    options: [
      "They load more slowly",
      "They hide the destination, potentially leading users to malicious sites",
      "They don't work on all devices",
      "They can't be tracked in analytics",
    ],
    correctAnswer: "They hide the destination, potentially leading users to malicious sites",
    explanation:
      "URL shorteners obscure the destination URL, which can be exploited to direct users to phishing or malware sites.",
    difficulty: "medium",
    xpReward: 50,
  },
  {
    id: "marketing-8",
    department: "Marketing",
    question: "Which security measure is most important for marketing websites?",
    options: [
      "Regular content updates",
      "Keeping software and plugins updated",
      "Using multiple themes",
      "Having many administrators",
    ],
    correctAnswer: "Keeping software and plugins updated",
    explanation:
      "Outdated software and plugins are common attack vectors. Regular updates patch security vulnerabilities.",
    difficulty: "easy",
    xpReward: 40,
  },
  {
    id: "marketing-9",
    department: "Marketing",
    question: "What is the best practice for securing customer testimonials and case studies?",
    options: [
      "Always use real customer names and details",
      "Obtain explicit permission and follow data protection regulations",
      "Only include positive feedback",
      "Use stock photos for all customer images",
    ],
    correctAnswer: "Obtain explicit permission and follow data protection regulations",
    explanation:
      "Getting permission and following regulations like GDPR protects both customer privacy and your organization from compliance issues.",
    difficulty: "medium",
    xpReward: 50,
  },
  {
    id: "marketing-10",
    department: "Marketing",
    question: "Which of the following is a security risk in influencer marketing?",
    options: [
      "Working with micro-influencers",
      "Sharing account access with influencers",
      "Using tracking links",
      "Creating custom hashtags",
    ],
    correctAnswer: "Sharing account access with influencers",
    explanation:
      "Giving influencers direct access to your accounts creates security risks. Instead, use collaboration tools or limited access roles.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "marketing-11",
    department: "Marketing",
   "question": "What is phishing, and how might marketers fall victim to it?",
        "options": [
            " Legal data sharing technique",
            " Sending large volumes of ads",
            " Fraudulent emails that trick users into revealing sensitive info",
            " Using copyrighted content without permission"
        ],
        correctAnswer: " Fraudulent emails that trick users into revealing sensitive info",
    explanation:
      "Phishing involves deceptive emails designed to trick users into revealing sensitive information like passwords or account details.",
    difficulty: "easy",
    xpReward: 40,
  },
  {
    id: "marketing-12",
    department: "Marketing",
    "question": "Why is it risky to download images from unverified emails?",
        "options": [
            " They are always high resolution",
            " They may contain malware or tracking pixels",
            " They increase campaign performance",
            " They clean your inbox"
        ],
        correctAnswer: " They may contain malware or tracking pixels",
    explanation:
      "Downloading images from unverified emails is risky because they may carry malware or tracking pixels that compromise security or privacy.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "marketing-13",
    department: "Marketing",
     "question": "What does a suspicious marketing campaign URL look like?",
        "options": [
            " Uses HTTPS and brand name",
            " Contains misspellings and random numbers",
            " Includes clear branding only",
            " Hosted on a trusted CMS"
        ],
        correctAnswer: " Contains misspellings and random numbers",
    explanation:
      "A suspicious marketing campaign URL often contains misspellings and random numbers, which are signs of phishing or malicious intent.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "marketing-14",
    department: "Marketing",
     "question": "How can public Wi-Fi compromise marketing presentations?",
        "options": [
            " Enables attackers to intercept data",
            " Speeds up uploads",
            " Makes data sharing more secure",
            " Blocks unverified content"
        ],
        correctAnswer: " Enables attackers to intercept data",
    explanation:
      "Public Wi-Fi can enable attackers to intercept data transmitted over the network, putting marketing presentations at risk of exposure or theft.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "marketing-15",
    department: "Marketing",
    "question": "Why should marketers avoid using personal devices for campaigns?",
        "options": [
            " They have better screens",
            " Easier to transport",
            " Less secure and prone to breaches",
            " Better battery life"
        ],
        correctAnswer: " Less secure and prone to breaches",
    explanation:
      "Personal devices often lack enterprise-grade security controls, making them more vulnerable to data breaches and unauthorized access during marketing campaigns.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "marketing-16",
    department: "Marketing",
    "question": "What are the signs of a compromised social media account?",
        "options": [
            " Increased likes",
            " Scheduled posts working well",
            " Unauthorized posts and messages",
            " Higher ad performance"
        ],
        correctAnswer: " Unauthorized posts and messages",
    explanation:
      "Unauthorized posts and messages indicate someone else may have gained access to the account, a common sign of compromise.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "marketing-17",
    department: "Marketing",
    "question": "How can weak passwords affect brand reputation?",
        "options": [
            " Improve ad delivery",
            " Enable unauthorized access to brand platforms",
            " Increase content views",
            " Reduce spam"
        ],
        correctAnswer: " Enable unauthorized access to brand platforms",
    explanation:
      "Weak passwords can be easily cracked, allowing attackers to access brand platforms and damage the company’s reputation.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "marketing-18",
    department: "Marketing",
    "question": "What kind of marketing data do hackers target most?",
        "options": [
            " Graphic templates",
            " Customer email lists and analytics",
            " Public posts",
            " Webinar themes"
        ],
        correctAnswer: " Customer email lists and analytics",
    explanation:
      "Hackers target customer email lists and analytics because they contain valuable personal and behavioral data that can be exploited for phishing or fraud.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "marketing-19",
    department: "Marketing",
     "question": "What is the importance of HTTPS in marketing websites?",
        "options": [
            " Secures data between user and website",
            " Increases ad budgets",
            " Optimizes images",
            " Connects to social media"
        ],
        correctAnswer: " Secures data between user and website",
    explanation:
      "HTTPS is important because it encrypts data exchanged between the user and the website, protecting it from interception or tampering.",
    difficulty: "medium",
    xpReward: 60,
  },



  {
    id: "marketing-20",
    department: "Marketing",
   
        "question": "How can clickbait links harm marketing workflows?",
        "options": [
            " Redirect to malicious sites or install malware",
            " Improve engagement",
            " Increase follower count",
            " Add SEO value"
        ],
        correctAnswer: " Redirect to malicious sites or install malware",
    explanation:
      "Clickbait links can lead users to malicious sites or install malware, disrupting systems and compromising data security.",
    difficulty: "easy",
    xpReward: 60,
  },
  {
    id: "marketing-21",
    department: "Marketing",
     "question": "Why should you not open attachments from unknown email addresses?",
        "options": [
            " They are too large",
            " They could contain malware",
            " They are spam-filtered",
            " They are text-only"
        ],
        correctAnswer: " They could contain malware",
    explanation:
      "Opening attachments from unknown emails is risky because they could contain malware that harms your system.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "marketing-22",
    department: "Marketing",
   "question": "What role do secure email gateways play in marketing?",
        "options": [
            " Improve open rates",
            " Filter malicious emails and attachments",
            " Build email templates",
            " Send bulk newsletters"
        ],
        correctAnswer: " Filter malicious emails and attachments",
    explanation:
      "Secure email gateways protect marketing teams by filtering out malicious emails and harmful attachments.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "marketing-23",
    department: "Marketing",
   "question": "What is spoofing in brand emails?",
        "options": [
            " Redirecting users",
            " Hacking passwords",
            " Faking sender identity to mimic a brand",
            " Overloading servers"
        ],
        correctAnswer: " Faking sender identity to mimic a brand",
    explanation:
      "Spoofing is when attackers fake the sender’s identity to make emails look like they come from a trusted brand.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "marketing-24",
    department: "Marketing",
    "question": "Why should marketers avoid storing customer emails in spreadsheets?",
        "options": [
            " They're hard to open",
            " They are insecure and easily leaked",
            " They increase analytics accuracy",
            " They're hard to share"
        ],
        correctAnswer: " They are insecure and easily leaked",
    explanation:
      "Storing customer emails in spreadsheets is risky because they are insecure and can be easily leaked.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "marketing-25",
    department: "Marketing",
    "question": "How can social engineering impact influencer partnerships?",
        "options": [
            " Hackers may impersonate influencers",
            " Improves collaboration",
            " Increases follower reach",
            " Boosts ad revenue"
        ],
        correctAnswer: " Hackers may impersonate influencers",
    explanation:
      "Social engineering can harm influencer partnerships because hackers may impersonate influencers to deceive others.",
    difficulty: "medium",
    xpReward: 60,
  },

  {
    id: "marketing-26",
    department: "Marketing",
    "question": "What are the dangers of fake leads from unknown sources?",
        "options": [
            " Boost engagement",
            " Inject malware or steal data",
            " Increase CTR",
            " Improve targeting"
        ],
        correctAnswer: " Inject malware or steal data",
    explanation:
      "Giving influencers direct access to your accounts creates security risks. Instead, use collaboration tools or limited access roles.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "marketing-27",
    department: "Marketing",
    "question": "What are the dangers of fake leads from unknown sources?",
        "options": [
            " Boost engagement",
            " Inject malware or steal data",
            " Increase CTR",
            " Improve targeting"
        ],
        correctAnswer: " Inject malware or steal data",
    explanation:
      "Fake leads from unknown sources are dangerous because they can inject malware or steal data.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "marketing-28",
    department: "Marketing",
     "question": "Why is marketing data a top target for cybercriminals?",
        "options": [
            " For free templates",
            " Contains personal and financial customer data",
            " To improve reach",
            " To test campaigns"
        ],
        correctAnswer: " Contains personal and financial customer data",
    explanation:
      "Giving influencers direct access to your accounts creates security risks. Instead, use collaboration tools or limited access roles.",
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "marketing-29",
    department: "Marketing",
    "question": "How can giveaways be used as phishing traps?",
        "options": [
            " Trick users into sharing personal info",
            " Improve loyalty",
            " Reward top followers",
            " Expand content reach"
        ],
        correctAnswer: " Trick users into sharing personal info",
    explanation:
      "Giveaways can be phishing traps by tricking users into sharing personal info.",
    difficulty: "medium",
    xpReward: 60,
  },

]
