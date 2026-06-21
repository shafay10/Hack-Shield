-- Step 1: Add email column to employees table if it doesn't exist
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'employees' AND column_name = 'email'
    ) THEN
        ALTER TABLE employees ADD COLUMN email TEXT;
    END IF;
END $$;

-- Step 2: Add unique constraint on email if it doesn't exist
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.table_constraints 
        WHERE constraint_name = 'employees_email_key'
    ) THEN
        ALTER TABLE employees ADD CONSTRAINT employees_email_key UNIQUE (email);
    END IF;
END $$;

-- Step 3: Create organization if it doesn't exist
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM organizations WHERE name = 'Hack Shield Inc.') THEN
        INSERT INTO organizations (name) VALUES ('Hack Shield Inc.');
    END IF;
END $$;

-- Step 4: Create admin user with email credentials
DO $$
DECLARE
    org_id UUID;
BEGIN
    SELECT id INTO org_id FROM organizations WHERE name = 'Hack Shield Inc.';
    
    -- Delete existing admin user if exists
    DELETE FROM employees WHERE email = 'sheildhack696@gmail.com' OR username = 'admin';
    
    -- Create new admin user
    INSERT INTO employees (
        full_name,
        username,
        email,
        password_hash,
        department,
        organization_id,
        is_admin,
        avatar_url
    ) VALUES (
        'Admin User',
        'admin',
        'sheildhack696@gmail.com',
        crypt('HackShield@123', gen_salt('bf')),
        'IT',
        org_id,
        true,
        'https://api.dicebear.com/7.x/avataaars/svg?seed=admin'
    );
END $$;

-- Step 5: Update existing test users to have email addresses
UPDATE employees SET email = 'john.it@hackshield.com' WHERE username = 'john.it';
UPDATE employees SET email = 'sarah.hr@hackshield.com' WHERE username = 'sarah.hr';
UPDATE employees SET email = 'mike.finance@hackshield.com' WHERE username = 'mike.finance';
UPDATE employees SET email = 'emily.marketing@hackshield.com' WHERE username = 'emily.marketing';

-- Step 6: Initialize employee_progress for admin if not exists
INSERT INTO employee_progress (employee_id, xp, level, correct_answers)
SELECT id, 0, 1, 0 FROM employees 
WHERE email = 'sheildhack696@gmail.com'
AND NOT EXISTS (
    SELECT 1 FROM employee_progress WHERE employee_progress.employee_id = employees.id
);

-- Step 7: Create the authenticate_employee function (optional, for future use)
CREATE OR REPLACE FUNCTION authenticate_employee(p_identifier TEXT, p_password TEXT)
RETURNS TABLE (
  id UUID,
  full_name TEXT,
  username TEXT,
  email TEXT,
  department TEXT,
  organization_id UUID,
  avatar_url TEXT,
  is_admin BOOLEAN
) AS $$
BEGIN
  RETURN QUERY
  SELECT e.id, e.full_name, e.username, e.email, e.department, e.organization_id, e.avatar_url, e.is_admin
  FROM employees e
  WHERE (e.username = p_identifier OR e.email = p_identifier)
  AND e.password_hash = crypt(p_password, e.password_hash);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
