-- Create the add_employee function
CREATE OR REPLACE FUNCTION add_employee(
    p_full_name TEXT,
    p_username TEXT,
    p_password TEXT,
    p_department TEXT,
    p_organization_id UUID,
    p_is_admin BOOLEAN DEFAULT false
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    new_employee_id UUID;
    name_column_exists BOOLEAN;
    full_name_column_exists BOOLEAN;
BEGIN
    -- Check which name column exists
    SELECT EXISTS(
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'employees' AND column_name = 'name'
    ) INTO name_column_exists;
    
    SELECT EXISTS(
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'employees' AND column_name = 'full_name'
    ) INTO full_name_column_exists;
    
    -- Insert employee using the correct column name
    IF full_name_column_exists THEN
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
            p_organization_id,
            p_is_admin
        ) RETURNING id INTO new_employee_id;
    ELSIF name_column_exists THEN
        INSERT INTO employees (
            name,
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
            p_organization_id,
            p_is_admin
        ) RETURNING id INTO new_employee_id;
    ELSE
        RAISE EXCEPTION 'No name column found in employees table';
    END IF;
    
    -- Initialize employee progress
    INSERT INTO employee_progress (employee_id, xp, level, correct_answers)
    VALUES (new_employee_id, 0, 1, 0);
    
    RETURN new_employee_id;
END;
$$;
