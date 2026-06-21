-- Create the authenticate_employee function
CREATE OR REPLACE FUNCTION authenticate_employee(p_username TEXT, p_password TEXT)
RETURNS TABLE (
  id UUID,
  full_name TEXT,
  username TEXT,
  department TEXT,
  organization_id UUID,
  avatar_url TEXT
) AS $$
BEGIN
  RETURN QUERY
  SELECT e.id, e.full_name, e.username, e.department, e.organization_id, e.avatar_url
  FROM employees e
  WHERE e.username = p_username
  AND e.password_hash = crypt(p_password, e.password_hash);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
