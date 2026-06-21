-- =====================================================
-- COMPLETE DATABASE RESET AND SETUP
-- This will completely reset and rebuild the database
-- =====================================================

-- Step 1: Drop everything to start fresh
-- =====================================================
DROP SCHEMA IF EXISTS public CASCADE;
CREATE SCHEMA public;
GRANT ALL ON SCHEMA public TO postgres;
GRANT ALL ON SCHEMA public TO public;

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Step 2: Create all tables from scratch
-- =====================================================

-- Create organizations table
CREATE TABLE organizations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create employees table with all required columns
CREATE TABLE employees (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name TEXT NOT NULL,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE,
    password_hash TEXT NOT NULL,
    department TEXT NOT NULL CHECK (department IN ('HR', 'IT', 'Finance', 'Marketing')),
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
    );
    
    -- Insert sample employees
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
    
    -- Initialize progress for all employees
    INSERT INTO employee_progress (employee_id, xp, level, correct_answers)
    SELECT id, 0, 1, 0 FROM employees;
    
END $$;

-- Insert badges
INSERT INTO badges (name, description, department, xp_required) VALUES
('Cybersecurity Novice', 'Completed your first security challenge', NULL, 10),
('IT Security Expert', 'Completed all IT security challenges', 'IT', 100),
('HR Security Champion', 'Completed all HR security challenges', 'HR', 100),
('Finance Security Guardian', 'Completed all Finance security challenges', 'Finance', 100),
('Marketing Security Advocate', 'Completed all Marketing security challenges', 'Marketing', 100);

-- Step 4: Show results
-- =====================================================
SELECT 
    'DATABASE SETUP COMPLETE!' as status,
    (SELECT COUNT(*) FROM organizations) as organizations,
    (SELECT COUNT(*) FROM employees) as total_employees,
    (SELECT COUNT(*) FROM employees WHERE is_admin = true) as admin_users,
    (SELECT COUNT(*) FROM employees WHERE is_admin = false) as regular_employees,
    (SELECT COUNT(*) FROM employee_progress) as progress_records,
    (SELECT COUNT(*) FROM badges) as total_badges;

-- Show all employees with their progress
SELECT 
    e.full_name,
    e.username,
    e.email,
    e.department,
    CASE WHEN e.is_admin THEN 'Admin' ELSE 'Employee' END as role,
    p.xp,
    p.level,
    p.correct_answers
FROM employees e
LEFT JOIN employee_progress p ON e.id = p.employee_id
ORDER BY e.is_admin DESC, e.department, e.full_name;
