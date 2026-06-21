-- Create organizations table
CREATE TABLE IF NOT EXISTS organizations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create employees table
CREATE TABLE IF NOT EXISTS employees (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name TEXT NOT NULL,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  department TEXT NOT NULL CHECK (department IN ('IT', 'HR', 'Finance', 'Marketing')),
  organization_id UUID REFERENCES organizations(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  avatar_url TEXT
);

-- Create employee_progress table to track XP and levels
CREATE TABLE IF NOT EXISTS employee_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,
  xp INTEGER DEFAULT 0,
  level INTEGER DEFAULT 1,
  correct_answers INTEGER DEFAULT 0,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create badges table
CREATE TABLE IF NOT EXISTS badges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT,
  requirement_type TEXT NOT NULL,
  requirement_value INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create employee_badges junction table
CREATE TABLE IF NOT EXISTS employee_badges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,
  badge_id UUID REFERENCES badges(id) ON DELETE CASCADE,
  earned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(employee_id, badge_id)
);

-- Create challenges table
CREATE TABLE IF NOT EXISTS challenges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  department TEXT,
  difficulty TEXT NOT NULL,
  xp_reward INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create employee_challenges junction table
CREATE TABLE IF NOT EXISTS employee_challenges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,
  challenge_id UUID REFERENCES challenges(id) ON DELETE CASCADE,
  completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(employee_id, challenge_id)
);

-- Insert default organization
INSERT INTO organizations (name) VALUES ('ShieldHack') ON CONFLICT DO NOTHING;

-- Insert default admin (username: admin, password: admin123)
INSERT INTO employees (full_name, username, password_hash, department, organization_id)
SELECT 'Admin User', 'admin', '$2a$10$rRyAUHOYSbZ0EsQkh4aZAuAUJCu7xWpYEGH.DCww9.oRcCdv3MN9a', 'IT', id
FROM organizations
WHERE name = 'ShieldHack'
ON CONFLICT DO NOTHING;

-- Insert sample badges
INSERT INTO badges (name, description, image_url, requirement_type, requirement_value) VALUES
('Beginner', 'Complete your first security challenge', '/badges/beginner.svg', 'challenges_completed', 1),
('Intermediate', 'Complete 5 security challenges', '/badges/intermediate.svg', 'challenges_completed', 5),
('Advanced', 'Complete 10 security challenges', '/badges/advanced.svg', 'challenges_completed', 10),
('Expert', 'Complete 20 security challenges', '/badges/expert.svg', 'challenges_completed', 20),
('Master', 'Complete all security challenges', '/badges/master.svg', 'challenges_completed', 30),
('Level 5', 'Reach level 5', '/badges/level5.svg', 'level', 5),
('Level 10', 'Reach level 10', '/badges/level10.svg', 'level', 10),
('Perfect Score', 'Get 10 correct answers in a row', '/badges/perfect.svg', 'correct_streak', 10)
ON CONFLICT DO NOTHING;

-- Insert sample challenges
INSERT INTO challenges (title, description, department, difficulty, xp_reward) VALUES
('Password Security', 'Learn how to create and manage secure passwords', NULL, 'Easy', 50),
('Phishing Awareness', 'Learn to identify and avoid phishing attempts', NULL, 'Easy', 50),
('Data Protection', 'Best practices for protecting sensitive data', NULL, 'Medium', 100),
('Mobile Security', 'Securing your mobile devices', NULL, 'Medium', 100),
('Social Engineering', 'Understanding and preventing social engineering attacks', NULL, 'Hard', 150),
('IT Security Protocols', 'Advanced security protocols for IT professionals', 'IT', 'Hard', 200),
('HR Data Compliance', 'Handling employee data securely', 'HR', 'Medium', 100),
('Financial Data Security', 'Protecting financial information', 'Finance', 'Hard', 150),
('Marketing Data Protection', 'Securing customer and marketing data', 'Marketing', 'Medium', 100)
ON CONFLICT DO NOTHING;

-- Create RLS policies
ALTER TABLE employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE employee_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE employee_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE employee_challenges ENABLE ROW LEVEL SECURITY;

-- Create policy for employees (admins can see all, employees can only see themselves)
CREATE POLICY employee_select_policy ON employees
  FOR SELECT USING (
    (username = current_user) OR
    (username = 'admin')
  );

-- Create policy for employee_progress
CREATE POLICY progress_select_policy ON employee_progress
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM employees
      WHERE employees.id = employee_progress.employee_id
      AND (employees.username = current_user OR employees.username = 'admin')
    )
  );

-- Create policy for employee_badges
CREATE POLICY badges_select_policy ON employee_badges
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM employees
      WHERE employees.id = employee_badges.employee_id
      AND (employees.username = current_user OR employees.username = 'admin')
    )
  );

-- Create policy for employee_challenges
CREATE POLICY challenges_select_policy ON employee_challenges
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM employees
      WHERE employees.id = employee_challenges.employee_id
      AND (employees.username = current_user OR employees.username = 'admin')
    )
  );

-- Create functions for authentication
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

-- Create function to add employee
CREATE OR REPLACE FUNCTION add_employee(
  p_full_name TEXT,
  p_username TEXT,
  p_password TEXT,
  p_department TEXT,
  p_organization_id UUID
)
RETURNS UUID AS $$
DECLARE
  v_employee_id UUID;
BEGIN
  -- Insert employee
  INSERT INTO employees (full_name, username, password_hash, department, organization_id)
  VALUES (p_full_name, p_username, crypt(p_password, gen_salt('bf')), p_department, p_organization_id)
  RETURNING id INTO v_employee_id;
  
  -- Initialize progress
  INSERT INTO employee_progress (employee_id, xp, level)
  VALUES (v_employee_id, 0, 1);
  
  RETURN v_employee_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create function to update employee XP
CREATE OR REPLACE FUNCTION update_employee_xp(
  p_employee_id UUID,
  p_xp_earned INTEGER
)
RETURNS TABLE (
  new_xp INTEGER,
  new_level INTEGER,
  leveled_up BOOLEAN
) AS $$
DECLARE
  v_current_xp INTEGER;
  v_current_level INTEGER;
  v_new_level INTEGER;
  v_leveled_up BOOLEAN := FALSE;
BEGIN
  -- Get current XP and level
  SELECT xp, level INTO v_current_xp, v_current_level
  FROM employee_progress
  WHERE employee_id = p_employee_id;
  
  -- Calculate new XP
  v_current_xp := v_current_xp + p_xp_earned;
  
  -- Calculate new level (simple formula: level = 1 + floor(xp / 100))
  v_new_level := 1 + floor(v_current_xp / 100);
  
  -- Check if leveled up
  IF v_new_level > v_current_level THEN
    v_leveled_up := TRUE;
  END IF;
  
  -- Update progress
  UPDATE employee_progress
  SET xp = v_current_xp,
      level = v_new_level,
      updated_at = NOW()
  WHERE employee_id = p_employee_id;
  
  -- Return results
  RETURN QUERY SELECT v_current_xp, v_new_level, v_leveled_up;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create function to award badges
CREATE OR REPLACE FUNCTION check_and_award_badges(p_employee_id UUID)
RETURNS TABLE (
  badge_id UUID,
  badge_name TEXT,
  badge_description TEXT,
  badge_image_url TEXT
) AS $$
BEGIN
  -- Check for level badges
  INSERT INTO employee_badges (employee_id, badge_id)
  SELECT p_employee_id, b.id
  FROM badges b
  JOIN employee_progress ep ON ep.employee_id = p_employee_id
  WHERE b.requirement_type = 'level'
  AND ep.level >= b.requirement_value
  AND NOT EXISTS (
    SELECT 1 FROM employee_badges eb
    WHERE eb.employee_id = p_employee_id
    AND eb.badge_id = b.id
  )
  RETURNING badge_id;
  
  -- Check for challenges completed badges
  INSERT INTO employee_badges (employee_id, badge_id)
  SELECT p_employee_id, b.id
  FROM badges b
  WHERE b.requirement_type = 'challenges_completed'
  AND (
    SELECT COUNT(*) FROM employee_challenges ec
    WHERE ec.employee_id = p_employee_id
  ) >= b.requirement_value
  AND NOT EXISTS (
    SELECT 1 FROM employee_badges eb
    WHERE eb.employee_id = p_employee_id
    AND eb.badge_id = b.id
  )
  RETURNING badge_id;
  
  -- Return newly awarded badges
  RETURN QUERY
  SELECT eb.badge_id, b.name, b.description, b.image_url
  FROM employee_badges eb
  JOIN badges b ON eb.badge_id = b.id
  WHERE eb.employee_id = p_employee_id
  AND eb.earned_at > NOW() - INTERVAL '5 seconds';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
