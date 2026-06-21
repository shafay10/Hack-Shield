-- =====================================================
-- RESTORE TO FULLY FUNCTIONAL STATE
-- This restores the working employee system with 3 mock users
-- =====================================================

-- Step 1: Drop everything and start fresh
-- =====================================================
DROP SCHEMA IF EXISTS public CASCADE;
CREATE SCHEMA public;
GRANT ALL ON SCHEMA public TO postgres;
GRANT ALL ON SCHEMA public TO public;

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Step 2: Create all tables
-- =====================================================

-- Create organizations table
CREATE TABLE organizations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create employees table
CREATE TABLE employees (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name TEXT NOT NULL,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE,
    password_hash TEXT NOT NULL,
    department TEXT NOT NULL,
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    is_admin BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create employee_progress table
CREATE TABLE employee_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    employee_id UUID UNIQUE NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    xp INTEGER DEFAULT 0,
    level INTEGER DEFAULT 1,
    correct_answers INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create badges table
CREATE TABLE badges (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL UNIQUE,
    description TEXT,
    department TEXT,
    xp_required INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create employee_badges table
CREATE TABLE employee_badges (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    badge_id UUID NOT NULL REFERENCES badges(id) ON DELETE CASCADE,
    awarded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(employee_id, badge_id)
);

-- Create employee_completed_questions table
CREATE TABLE employee_completed_questions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    question_id TEXT NOT NULL,
    department TEXT,
    xp_earned INTEGER DEFAULT 10,
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(employee_id, question_id)
);

-- Step 3: Insert initial data
-- =====================================================

-- Insert organization
INSERT INTO organizations (name) VALUES ('Hack Shield Inc.');

-- Get organization ID for use in employee creation
DO $$
DECLARE
    org_id UUID;
    admin_id UUID;
    john_id UUID;
    sarah_id UUID;
    mike_id UUID;
    novice_badge_id UUID;
BEGIN
    SELECT id INTO org_id FROM organizations WHERE name = 'Hack Shield Inc.' LIMIT 1;
    
    -- Insert admin user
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
    ) RETURNING id INTO admin_id;
    
    -- Insert 3 mock employees
    INSERT INTO employees (
        full_name,
        username,
        email,
        password_hash,
        department,
        organization_id,
        is_admin
    ) VALUES 
    (
        'John Smith',
        'john.smith',
        'john.smith@hackshield.com',
        crypt('password123', gen_salt('bf')),
        'IT',
        org_id,
        false
    ),
    (
        'Sarah Wilson',
        'sarah.wilson',
        'sarah.wilson@hackshield.com',
        crypt('password123', gen_salt('bf')),
        'HR',
        org_id,
        false
    ),
    (
        'Mike Johnson',
        'mike.johnson',
        'mike.johnson@hackshield.com',
        crypt('password123', gen_salt('bf')),
        'Finance',
        org_id,
        false
    );
    
    -- Get employee IDs
    SELECT id INTO john_id FROM employees WHERE username = 'john.smith';
    SELECT id INTO sarah_id FROM employees WHERE username = 'sarah.wilson';
    SELECT id INTO mike_id FROM employees WHERE username = 'mike.johnson';
    
    -- Initialize progress for all employees
    INSERT INTO employee_progress (employee_id, xp, level, correct_answers) VALUES
    (admin_id, 0, 1, 0),
    (john_id, 25, 1, 2),
    (sarah_id, 15, 1, 1),
    (mike_id, 35, 1, 3);
    
    -- Insert badges
    INSERT INTO badges (name, description, department, xp_required) VALUES
    ('Cybersecurity Novice', 'Completed your first security challenge', NULL, 10),
    ('IT Security Expert', 'Completed all IT security challenges', 'IT', 100),
    ('HR Security Champion', 'Completed all HR security challenges', 'HR', 100),
    ('Finance Security Guardian', 'Completed all Finance security challenges', 'Finance', 100),
    ('Marketing Security Advocate', 'Completed all Marketing security challenges', 'Marketing', 100);
    
    -- Get badge ID
    SELECT id INTO novice_badge_id FROM badges WHERE name = 'Cybersecurity Novice';
    
    -- Award badges to employees who have completed challenges
    INSERT INTO employee_badges (employee_id, badge_id) VALUES
    (john_id, novice_badge_id),
    (sarah_id, novice_badge_id),
    (mike_id, novice_badge_id);
    
    -- Add some completed questions
    INSERT INTO employee_completed_questions (employee_id, question_id, department, xp_earned) VALUES
    (john_id, 'q1', 'IT', 10),
    (john_id, 'q2', 'IT', 15),
    (sarah_id, 'q1', 'HR', 15),
    (mike_id, 'q1', 'Finance', 10),
    (mike_id, 'q2', 'Finance', 15),
    (mike_id, 'q3', 'Finance', 10);
    
END $$;

-- Step 4: Create authentication function
-- =====================================================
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
    result JSON;
BEGIN
    -- Find employee by username and verify password
    SELECT e.* INTO employee_record
    FROM employees e
    WHERE e.username = p_username
    AND e.password_hash = crypt(p_password, e.password_hash)
    AND e.is_admin = false;
    
    -- If employee found, get their progress
    IF FOUND THEN
        SELECT * INTO progress_record
        FROM employee_progress
        WHERE employee_id = employee_record.id;
        
        SELECT json_build_object(
            'success', true,
            'employee', json_build_object(
                'id', employee_record.id,
                'full_name', employee_record.full_name,
                'username', employee_record.username,
                'email', employee_record.email,
                'department', employee_record.department,
                'created_at', employee_record.created_at
            ),
            'progress', json_build_object(
                'xp', COALESCE(progress_record.xp, 0),
                'level', COALESCE(progress_record.level, 1),
                'correct_answers', COALESCE(progress_record.correct_answers, 0),
                'completed_challenges', COALESCE(progress_record.correct_answers, 0),
                'badges_count', (
                    SELECT COUNT(*) FROM employee_badges WHERE employee_id = employee_record.id
                )
            )
        ) INTO result;
        
        RETURN result;
    ELSE
        RETURN json_build_object('success', false, 'error', 'Invalid credentials');
    END IF;
END;
$$;

-- Step 5: Show results
-- =====================================================
SELECT 
    'SYSTEM RESTORED TO WORKING STATE!' as status,
    (SELECT COUNT(*) FROM organizations) as organizations,
    (SELECT COUNT(*) FROM employees) as total_employees,
    (SELECT COUNT(*) FROM employees WHERE is_admin = true) as admin_users,
    (SELECT COUNT(*) FROM employees WHERE is_admin = false) as regular_employees,
    (SELECT COUNT(*) FROM employee_progress) as progress_records,
    (SELECT COUNT(*) FROM badges) as total_badges,
    (SELECT COUNT(*) FROM employee_completed_questions) as completed_questions;

-- Show all employees with their progress
SELECT 
    e.full_name,
    e.username,
    e.email,
    e.department,
    CASE WHEN e.is_admin THEN 'Admin' ELSE 'Employee' END as role,
    p.xp,
    p.level,
    p.correct_answers,
    (SELECT COUNT(*) FROM employee_badges eb WHERE eb.employee_id = e.id) as badges_earned
FROM employees e
LEFT JOIN employee_progress p ON e.id = p.employee_id
ORDER BY e.is_admin DESC, e.department, e.full_name;

-- Show login credentials
SELECT 
    'LOGIN CREDENTIALS:' as info,
    'Admin: sheildhack696@gmail.com / HackShield@123' as admin_login,
    'Employee 1: john.smith / password123' as employee1_login,
    'Employee 2: sarah.wilson / password123' as employee2_login,
    'Employee 3: mike.johnson / password123' as employee3_login;
