-- Add email column to employees table
ALTER TABLE employees ADD COLUMN IF NOT EXISTS email TEXT;

-- Add unique constraint on email
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.table_constraints 
        WHERE constraint_name = 'employees_email_key' AND table_name = 'employees'
    ) THEN
        ALTER TABLE employees ADD CONSTRAINT employees_email_key UNIQUE (email);
    END IF;
END $$;

-- Update the admin user to have the email
UPDATE employees 
SET email = 'sheildhack696@gmail.com' 
WHERE username = 'admin';

-- If admin user doesn't exist, create it
DO $$
DECLARE
    org_id UUID;
BEGIN
    -- Get organization ID
    SELECT id INTO org_id FROM organizations WHERE name = 'Hack Shield Inc.' LIMIT 1;
    
    -- If no organization exists, create one
    IF org_id IS NULL THEN
        INSERT INTO organizations (name) VALUES ('Hack Shield Inc.') RETURNING id INTO org_id;
    END IF;
    
    -- Create admin user if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM employees WHERE username = 'admin') THEN
        INSERT INTO employees (
            full_name,
            username,
            email,
            password_hash,
            department,
            organization_id,
            is_admin
        ) VALUES (
            'Admin User',
            'admin',
            'sheildhack696@gmail.com',
            crypt('HackShield@123', gen_salt('bf')),
            'IT',
            org_id,
            true
        );
    END IF;
END $$;

-- Initialize employee_progress for admin if not exists
INSERT INTO employee_progress (employee_id, xp, level, correct_answers)
SELECT id, 0, 1, 0 FROM employees 
WHERE username = 'admin'
AND NOT EXISTS (
    SELECT 1 FROM employee_progress WHERE employee_progress.employee_id = employees.id
);
