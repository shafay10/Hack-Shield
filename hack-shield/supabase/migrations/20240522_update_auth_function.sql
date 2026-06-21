-- Update the authenticate_employee function to support email login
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
