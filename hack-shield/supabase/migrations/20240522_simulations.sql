-- Create simulations table
CREATE TABLE IF NOT EXISTS simulations (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    department TEXT NOT NULL CHECK (department IN ('HR', 'IT', 'Finance', 'Marketing')),
    level TEXT NOT NULL CHECK (level IN ('Intermediate', 'Hard')),
    title TEXT NOT NULL,
    scenario TEXT NOT NULL,
    options TEXT[] NOT NULL CHECK (array_length(options, 1) = 4),
    correct_answer TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert sample simulation data
INSERT INTO simulations (department, level, title, scenario, options, correct_answer) VALUES

-- IT Department Simulations
('IT', 'Intermediate', 'Suspicious Email Attachment', 
'You receive an email from what appears to be your bank with an urgent security alert. The email contains a PDF attachment labeled "Security_Update_Required.pdf" and asks you to open it immediately to verify your account details.',
ARRAY['Open the attachment immediately to check the security alert', 'Forward the email to your IT department for verification', 'Delete the email and contact your bank directly through official channels', 'Reply to the email asking for more information'],
'Delete the email and contact your bank directly through official channels'),

('IT', 'Hard', 'Advanced Persistent Threat', 
'Your system monitoring tools detect unusual network traffic patterns. There are multiple failed login attempts from various IP addresses, followed by successful logins using legitimate credentials. The activity occurs during off-hours and involves accessing sensitive database servers.',
ARRAY['Immediately shut down all network connections', 'Monitor the activity for 24 hours to gather more evidence', 'Isolate affected systems and initiate incident response protocol', 'Change all user passwords and hope the problem resolves'],
'Isolate affected systems and initiate incident response protocol'),

-- HR Department Simulations
('HR', 'Intermediate', 'Fake Job Application', 
'You receive a job application via email from someone claiming to be a highly qualified candidate. The email includes a resume attachment and requests immediate consideration for a senior position. The sender uses a personal email address and the resume contains some formatting inconsistencies.',
ARRAY['Open the resume immediately to review the candidate', 'Forward the application to the hiring manager without review', 'Scan the attachment with antivirus before opening and verify sender identity', 'Delete the email as it looks suspicious'],
'Scan the attachment with antivirus before opening and verify sender identity'),

('HR', 'Hard', 'Social Engineering Attack', 
'Someone calls claiming to be from the IT department, saying they need to verify employee information for a security audit. They ask for usernames, employee IDs, and department information of several staff members. They sound professional and mention recent company events.',
ARRAY['Provide the requested information since they seem legitimate', 'Ask for their employee ID and call back through official IT channels', 'Transfer them to your manager to handle the request', 'Hang up immediately without explanation'],
'Ask for their employee ID and call back through official IT channels'),

-- Finance Department Simulations
('Finance', 'Intermediate', 'Invoice Fraud Attempt', 
'You receive an email that appears to be from a regular vendor requesting payment for an invoice. However, the bank account details in the invoice are different from previous payments, and the email address has a slight variation from the usual vendor contact.',
ARRAY['Process the payment immediately to avoid late fees', 'Contact the vendor through previously verified contact information to confirm', 'Forward the invoice to accounts payable for processing', 'Pay using the new bank details as vendors sometimes change accounts'],
'Contact the vendor through previously verified contact information to confirm'),

('Finance', 'Hard', 'CEO Fraud (Business Email Compromise)', 
'You receive an urgent email appearing to be from the CEO requesting an immediate wire transfer of $50,000 to a vendor for a "confidential acquisition deal." The email emphasizes secrecy and urgency, asking you to handle this personally without involving others.',
ARRAY['Process the transfer immediately as requested by the CEO', 'Call the CEO directly using a known phone number to verify the request', 'Forward the email to the CFO for approval', 'Delay the transfer until the next business day'],
'Call the CEO directly using a known phone number to verify the request'),

-- Marketing Department Simulations
('Marketing', 'Intermediate', 'Fake Social Media Campaign', 
'You receive a message on LinkedIn from someone claiming to represent a major brand, offering a lucrative partnership opportunity. They ask you to click a link to view the campaign details and provide your company login credentials to access their "partner portal."',
ARRAY['Click the link and provide credentials to explore the opportunity', 'Research the company independently and contact them through official channels', 'Share the opportunity with colleagues before responding', 'Ignore the message completely'],
'Research the company independently and contact them through official channels'),

('Marketing', 'Hard', 'Compromised Website Analytics', 
'Your website analytics show unusual traffic patterns with high bounce rates from specific geographic regions. You also notice new admin users in your content management system that you don''t recognize, and some blog posts have been modified with suspicious links.',
ARRAY['Continue monitoring to gather more data about the attack', 'Immediately change all admin passwords and remove unknown users', 'Contact your web hosting provider to investigate', 'Restore the website from the most recent backup'],
'Immediately change all admin passwords and remove unknown users');

-- Create index for better query performance
CREATE INDEX IF NOT EXISTS idx_simulations_department_level ON simulations(department, level);
