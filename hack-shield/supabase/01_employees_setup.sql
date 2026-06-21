-- =====================================================
-- STEP 1: CREATE EMPLOYEES TABLE AND FUNCTIONS
-- =====================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Create organizations table (if not exists)
CREATE TABLE IF NOT EXISTS organizations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default organization
INSERT INTO organizations (name) VALUES ('Hack Shield Inc.') 
ON CONFLICT (name) DO NOTHING;

-- Create employees table
CREATE TABLE IF NOT EXISTS employees (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name TEXT NOT NULL,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    department TEXT NOT NULL CHECK (department IN ('IT', 'HR', 'Finance', 'Marketing')),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    is_admin BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create employee_progress table for tracking XP, levels, etc.
CREATE TABLE IF NOT EXISTS employee_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    employee_id UUID UNIQUE NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    xp INTEGER DEFAULT 0,
    level INTEGER DEFAULT 1,
    completed_challenges INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create badges table (if not exists)
CREATE TABLE IF NOT EXISTS badges (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL UNIQUE,
    description TEXT,
    icon TEXT,
    department TEXT,
    xp_required INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create employee_badges junction table
CREATE TABLE IF NOT EXISTS employee_badges (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    badge_id UUID NOT NULL REFERENCES badges(id) ON DELETE CASCADE,
    earned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(employee_id, badge_id)
);

-- Insert some default badges
INSERT INTO badges (name, description, icon, department, xp_required) VALUES
('Security Novice', 'Completed first security challenge', '🛡️', NULL, 10),
('IT Expert', 'Mastered IT security challenges', '💻', 'IT', 100),
('HR Champion', 'Completed all HR security training', '👥', 'HR', 100),
('Finance Guardian', 'Protected financial data', '💰', 'Finance', 100),
('Marketing Pro', 'Secured marketing campaigns', '📢', 'Marketing', 100)
ON CONFLICT (name) DO NOTHING;

-- Function to securely add employees
CREATE OR REPLACE FUNCTION add_employee(
    p_full_name TEXT,
    p_username TEXT,
    p_password TEXT,
    p_department TEXT
)
RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    new_employee_id UUID;
    org_id UUID;
    result JSON;
BEGIN
    -- Get organization ID
    SELECT id INTO org_id FROM organizations WHERE name = 'Hack Shield Inc.' LIMIT 1;
    
    -- Check if username already exists
    IF EXISTS (SELECT 1 FROM employees WHERE username = p_username) THEN
        RETURN json_build_object('success', false, 'error', 'Username already exists');
    END IF;
    
    -- Insert new employee with hashed password
    INSERT INTO employees (
        full_name,
        username,
        password_hash,
        department,
        organization_id,
        is_admin
    ) VALUES (
        p_full_name,
        p_username,
        crypt(p_password, gen_salt('bf')),
        p_department,
        org_id,
        false
    ) RETURNING id INTO new_employee_id;
    
    -- Initialize employee progress
    INSERT INTO employee_progress (employee_id, xp, level, completed_challenges)
    VALUES (new_employee_id, 0, 1, 0);
    
    -- Return success response
    SELECT json_build_object(
        'success', true,
        'employee_id', new_employee_id,
        'message', 'Employee added successfully'
    ) INTO result;
    
    RETURN result;
END;
$$;

-- Function to authenticate employees
CREATE OR REPLACE FUNCTION authenticate_employee(
    p_username TEXT,
    p_password TEXT
)
RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    employee_record RECORD;
    progress_record RECORD;
    badges_count INTEGER;
    result JSON;
BEGIN
    -- Find employee and verify password
    SELECT e.* INTO employee_record
    FROM employees e
    WHERE e.username = p_username
    AND e.password_hash = crypt(p_password, e.password_hash)
    AND e.is_admin = false;
    
    -- If employee not found or wrong password
    IF NOT FOUND THEN
        RETURN json_build_object('success', false, 'error', 'Invalid credentials');
    END IF;
    
    -- Get employee progress
    SELECT * INTO progress_record
    FROM employee_progress
    WHERE employee_id = employee_record.id;
    
    -- Count earned badges
    SELECT COUNT(*) INTO badges_count
    FROM employee_badges
    WHERE employee_id = employee_record.id;
    
    -- Return employee data with progress
    SELECT json_build_object(
        'success', true,
        'employee', json_build_object(
            'id', employee_record.id,
            'full_name', employee_record.full_name,
            'username', employee_record.username,
            'department', employee_record.department,
            'created_at', employee_record.created_at
        ),
        'progress', json_build_object(
            'xp', COALESCE(progress_record.xp, 0),
            'level', COALESCE(progress_record.level, 1),
            'completed_challenges', COALESCE(progress_record.completed_challenges, 0),
            'badges_count', badges_count
        )
    ) INTO result;
    
    RETURN result;
END;
$$;

-- Function to get all employees (for admin)
CREATE OR REPLACE FUNCTION get_all_employees()
RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    result JSON;
BEGIN
    SELECT json_agg(
        json_build_object(
            'id', e.id,
            'full_name', e.full_name,
            'username', e.username,
            'department', e.department,
            'created_at', e.created_at,
            'xp', COALESCE(p.xp, 0),
            'level', COALESCE(p.level, 1),
            'completed_challenges', COALESCE(p.completed_challenges, 0),
            'badges_count', COALESCE(b.badge_count, 0)
        )
    ) INTO result
    FROM employees e
    LEFT JOIN employee_progress p ON e.id = p.employee_id
    LEFT JOIN (
        SELECT employee_id, COUNT(*) as badge_count
        FROM employee_badges
        GROUP BY employee_id
    ) b ON e.id = b.employee_id
    WHERE e.is_admin = false
    ORDER BY e.created_at DESC;
    
    RETURN COALESCE(result, '[]'::json);
END;
$$;

-- Create the mock employee account: Dua Anjum
DO $$
DECLARE
    org_id UUID;
    mock_employee_id UUID;
    badge_id UUID;
BEGIN
    -- Get organization ID
    SELECT id INTO org_id FROM organizations WHERE name = 'Hack Shield Inc.' LIMIT 1;
    
    -- Insert mock employee: Dua Anjum
    INSERT INTO employees (
        full_name,
        username,
        password_hash,
        department,
        organization_id,
        is_admin
    ) VALUES (
        'Dua Anjum',
        'dua.anjum',
        crypt('test1234', gen_salt('bf')),
        'HR',
        org_id,
        false
    ) RETURNING id INTO mock_employee_id
    ON CONFLICT (username) DO UPDATE SET
        password_hash = crypt('test1234', gen_salt('bf'))
    RETURNING id INTO mock_employee_id;
    
    -- Get the employee ID if it already existed
    IF mock_employee_id IS NULL THEN
        SELECT id INTO mock_employee_id FROM employees WHERE username = 'dua.anjum';
    END IF;
    
    -- Initialize/update progress for mock employee
    INSERT INTO employee_progress (employee_id, xp, level, completed_challenges)
    VALUES (mock_employee_id, 50, 1, 2)
    ON CONFLICT (employee_id) DO UPDATE SET
        xp = 50,
        level = 1,
        completed_challenges = 2;
    
    -- Give mock employee a badge
    SELECT id INTO badge_id FROM badges WHERE name = 'Security Novice' LIMIT 1;
    IF badge_id IS NOT NULL THEN
        INSERT INTO employee_badges (employee_id, badge_id)
        VALUES (mock_employee_id, badge_id)
        ON CONFLICT (employee_id, badge_id) DO NOTHING;
    END IF;
    
END $$;

-- Show results
SELECT 
    'DATABASE SETUP COMPLETE!' as status,
    (SELECT COUNT(*) FROM employees WHERE is_admin = false) as total_employees,
    (SELECT COUNT(*) FROM employee_progress) as progress_records,
    (SELECT COUNT(*) FROM badges) as total_badges;

-- Show mock employee for testing
SELECT 
    'MOCK EMPLOYEE CREATED FOR TESTING:' as info,
    'Username: dua.anjum' as username,
    'Password: test1234' as password,
    'Department: HR' as department;
