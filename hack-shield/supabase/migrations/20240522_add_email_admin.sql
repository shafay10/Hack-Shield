-- Add email column to employees table if it doesn't exist
ALTER TABLE employees ADD COLUMN IF NOT EXISTS email TEXT UNIQUE;

-- Create admin user with email credentials
DO $$
DECLARE
    org_id UUID;
BEGIN
    -- Get the organization ID
    SELECT id INTO org_id FROM organizations WHERE name = 'Hack Shield Inc.' LIMIT 1;
    
    -- If no organization exists, create one
    IF org_id IS NULL THEN
        INSERT INTO organizations (name) VALUES ('Hack Shield Inc.') RETURNING id INTO org_id;
    END IF;

    -- Insert or update admin user with email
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
    )
    ON CONFLICT (username) DO UPDATE SET
        email = EXCLUDED.email,
        password_hash = EXCLUDED.password_hash;

    -- Also ensure there's a progress record for the admin
    INSERT INTO employee_progress (employee_id, xp, level, correct_answers)
    SELECT id, 0, 1, 0 FROM employees WHERE username = 'admin'
    ON CONFLICT (employee_id) DO NOTHING;
END $$;
