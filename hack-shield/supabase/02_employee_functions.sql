-- Step 2: Employee management functions

-- Function: Add new employee (Admin ke liye)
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
    -- Organization ID get karein
    SELECT id INTO org_id FROM organizations WHERE name = 'Hack Shield Inc.' LIMIT 1;
    
    -- Check if username already exists
    IF EXISTS (SELECT 1 FROM employees WHERE username = p_username) THEN
        RAISE EXCEPTION 'Username already exists: %', p_username;
    END IF;
    
    -- New employee insert karein with hashed password
    INSERT INTO employees (
        full_name,
        username,
        password_hash,
        department,
        organization_id
    ) VALUES (
        p_full_name,
        p_username,
        crypt(p_password, gen_salt('bf')), -- Secure password hashing
        p_department,
        org_id
    ) RETURNING id INTO new_employee_id;
    
    -- Employee progress initialize karein
    INSERT INTO employee_progress (employee_id, xp, level, completed_challenges)
    VALUES (new_employee_id, 0, 1, 0);
    
    -- Success response return karein
    SELECT json_build_object(
        'success', true,
        'employee_id', new_employee_id,
        'message', 'Employee successfully added'
    ) INTO result;
    
    RETURN result;
END;
$$;

-- Function: Employee login authentication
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
    -- Employee find karein aur password verify karein
    SELECT e.* INTO employee_record
    FROM employees e
    WHERE e.username = p_username
    AND e.password_hash = crypt(p_password, e.password_hash);
    
    -- Agar employee mil gaya
    IF FOUND THEN
        -- Employee progress get karein
        SELECT * INTO progress_record
        FROM employee_progress
        WHERE employee_id = employee_record.id;
        
        -- Complete employee data return karein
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
                'completed_challenges', COALESCE(progress_record.completed_challenges, 0)
            )
        ) INTO result;
        
        RETURN result;
    ELSE
        -- Invalid credentials
        RETURN json_build_object(
            'success', false,
            'message', 'Invalid username or password'
        );
    END IF;
END;
$$;

-- Function: Get all employees (Admin dashboard ke liye)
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
            'completed_challenges', COALESCE(p.completed_challenges, 0)
        )
    ) INTO result
    FROM employees e
    LEFT JOIN employee_progress p ON e.id = p.employee_id
    ORDER BY e.created_at DESC;
    
    RETURN COALESCE(result, '[]'::json);
END;
$$;

SELECT 'Employee functions successfully created!' as status;
