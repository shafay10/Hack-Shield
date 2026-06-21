-- Create tables
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  department TEXT NOT NULL CHECK (department IN ('HR', 'IT', 'Finance', 'Marketing')),
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.employee_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id),
  level INTEGER NOT NULL DEFAULT 1,
  xp INTEGER NOT NULL DEFAULT 0,
  daily_streak INTEGER NOT NULL DEFAULT 0,
  hr_xp INTEGER NOT NULL DEFAULT 0,
  it_xp INTEGER NOT NULL DEFAULT 0,
  finance_xp INTEGER NOT NULL DEFAULT 0,
  marketing_xp INTEGER NOT NULL DEFAULT 0,
  completed_challenges UUID[] NOT NULL DEFAULT '{}',
  last_login TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE (user_id)
);

CREATE TABLE IF NOT EXISTS public.challenges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  department TEXT NOT NULL CHECK (department IN ('HR', 'IT', 'Finance', 'Marketing')),
  difficulty TEXT NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
  xp_reward INTEGER NOT NULL,
  time_estimate INTEGER NOT NULL, -- in minutes
  prerequisites UUID[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.badges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT NOT NULL,
  criteria TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.user_badges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id),
  badge_id UUID NOT NULL REFERENCES public.badges(id),
  earned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE (user_id, badge_id)
);

-- Create RLS policies
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employee_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.challenges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_badges ENABLE ROW LEVEL SECURITY;

-- Users can read their own data
CREATE POLICY "Users can read their own data" ON public.users
  FOR SELECT USING (auth.uid() = id);

-- Users can update their own data
CREATE POLICY "Users can update their own data" ON public.users
  FOR UPDATE USING (auth.uid() = id);

-- Users can read their own progress
CREATE POLICY "Users can read their own progress" ON public.employee_progress
  FOR SELECT USING (auth.uid() = user_id);

-- Users can update their own progress
CREATE POLICY "Users can update their own progress" ON public.employee_progress
  FOR UPDATE USING (auth.uid() = user_id);

-- Users can insert their own progress
CREATE POLICY "Users can insert their own progress" ON public.employee_progress
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Everyone can read challenges
CREATE POLICY "Everyone can read challenges" ON public.challenges
  FOR SELECT USING (true);

-- Everyone can read badges
CREATE POLICY "Everyone can read badges" ON public.badges
  FOR SELECT USING (true);

-- Users can read their own badges
CREATE POLICY "Users can read their own badges" ON public.user_badges
  FOR SELECT USING (auth.uid() = user_id);

-- Users can insert their own badges
CREATE POLICY "Users can insert their own badges" ON public.user_badges
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Insert sample data
INSERT INTO public.challenges (id, title, description, department, difficulty, xp_reward, time_estimate)
VALUES
  ('11111111-1111-1111-1111-111111111111', 'Phishing Email Detection', 'Learn to identify and avoid phishing emails targeting HR departments', 'HR', 'easy', 50, 10),
  ('22222222-2222-2222-2222-222222222222', 'Secure Document Handling', 'Best practices for handling sensitive employee information', 'HR', 'medium', 75, 15),
  ('33333333-3333-3333-3333-333333333333', 'Social Engineering Defense', 'Protect HR data from social engineering attacks', 'HR', 'hard', 100, 20),
  
  ('44444444-4444-4444-4444-444444444444', 'Password Security', 'Create and manage strong passwords for IT systems', 'IT', 'easy', 50, 10),
  ('55555555-5555-5555-5555-555555555555', 'Network Security Basics', 'Understanding network vulnerabilities and protections', 'IT', 'medium', 75, 15),
  ('66666666-6666-6666-6666-666666666666', 'Advanced Threat Detection', 'Identifying sophisticated cyber threats in IT infrastructure', 'IT', 'hard', 100, 20),
  
  ('77777777-7777-7777-7777-777777777777', 'Financial Data Protection', 'Safeguarding sensitive financial information', 'Finance', 'easy', 50, 10),
  ('88888888-8888-8888-8888-888888888888', 'Fraud Detection', 'Identifying potential financial fraud attempts', 'Finance', 'medium', 75, 15),
  ('99999999-9999-9999-9999-999999999999', 'Secure Financial Transactions', 'Ensuring the security of online financial operations', 'Finance', 'hard', 100, 20),
  
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Social Media Security', 'Protecting marketing accounts from unauthorized access', 'Marketing', 'easy', 50, 10),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Brand Protection Online', 'Defending your brand against digital threats', 'Marketing', 'medium', 75, 15),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'Campaign Security Strategy', 'Developing secure marketing campaigns', 'Marketing', 'hard', 100, 20);

INSERT INTO public.badges (id, title, description, icon, criteria)
VALUES
  ('dddddddd-dddd-dddd-dddd-dddddddddddd', 'Security Novice', 'Completed your first security challenge', '🔰', 'Complete 1 challenge'),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'Department Expert', 'Mastered your department''s security challenges', '🏆', 'Complete all challenges in your department'),
  ('ffffffff-ffff-ffff-ffff-ffffffffffff', 'Security Streak', 'Maintained a 5-day login streak', '🔥', 'Login for 5 consecutive days'),
  ('gggggggg-gggg-gggg-gggg-gggggggggggg', 'Cross-Department Learner', 'Completed challenges from multiple departments', '🌐', 'Complete challenges from at least 3 departments'),
  ('hhhhhhhh-hhhh-hhhh-hhhh-hhhhhhhhhhhh', 'Security Champion', 'Reached level 10 in security training', '🛡️', 'Reach level 10');

-- Create function to check and award badges
CREATE OR REPLACE FUNCTION check_and_award_badges()
RETURNS TRIGGER AS $$
DECLARE
  badge_id UUID;
  completed_count INTEGER;
  dept_challenges INTEGER;
  user_dept TEXT;
BEGIN
  -- Get user department
  SELECT department INTO user_dept FROM public.users WHERE id = NEW.user_id;
  
  -- Check for Security Novice badge
  IF array_length(NEW.completed_challenges, 1) = 1 THEN
    badge_id := 'dddddddd-dddd-dddd-dddd-dddddddddddd';
    INSERT INTO public.user_badges (user_id, badge_id)
    VALUES (NEW.user_id, badge_id)
    ON CONFLICT (user_id, badge_id) DO NOTHING;
  END IF;
  
  -- Check for Department Expert badge
  SELECT COUNT(*) INTO dept_challenges 
  FROM public.challenges 
  WHERE department = user_dept;
  
  completed_count := (
    SELECT COUNT(*)
    FROM public.challenges
    WHERE id = ANY(NEW.completed_challenges)
    AND department = user_dept
  );
  
  IF completed_count >= dept_challenges THEN
    badge_id := 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee';
    INSERT INTO public.user_badges (user_id, badge_id)
    VALUES (NEW.user_id, badge_id)
    ON CONFLICT (user_id, badge_id) DO NOTHING;
  END IF;
  
  -- Check for Security Streak badge
  IF NEW.daily_streak >= 5 THEN
    badge_id := 'ffffffff-ffff-ffff-ffff-ffffffffffff';
    INSERT INTO public.user_badges (user_id, badge_id)
    VALUES (NEW.user_id, badge_id)
    ON CONFLICT (user_id, badge_id) DO NOTHING;
  END IF;
  
  -- Check for Cross-Department Learner badge
  IF (
    SELECT COUNT(DISTINCT department)
    FROM public.challenges
    WHERE id = ANY(NEW.completed_challenges)
  ) >= 3 THEN
    badge_id := 'gggggggg-gggg-gggg-gggg-gggggggggggg';
    INSERT INTO public.user_badges (user_id, badge_id)
    VALUES (NEW.user_id, badge_id)
    ON CONFLICT (user_id, badge_id) DO NOTHING;
  END IF;
  
  -- Check for Security Champion badge
  IF NEW.level >= 10 THEN
    badge_id := 'hhhhhhhh-hhhh-hhhh-hhhh-hhhhhhhhhhhh';
    INSERT INTO public.user_badges (user_id, badge_id)
    VALUES (NEW.user_id, badge_id)
    ON CONFLICT (user_id, badge_id) DO NOTHING;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for badge awards
CREATE TRIGGER award_badges_trigger
AFTER INSERT OR UPDATE ON public.employee_progress
FOR EACH ROW
EXECUTE FUNCTION check_and_award_badges();

-- Create function to update user level based on XP
CREATE OR REPLACE FUNCTION update_user_level()
RETURNS TRIGGER AS $$
BEGIN
  -- Simple level calculation: level = XP / 100 + 1
  NEW.level := (NEW.xp / 100) + 1;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for level updates
CREATE TRIGGER update_level_trigger
BEFORE INSERT OR UPDATE OF xp ON public.employee_progress
FOR EACH ROW
EXECUTE FUNCTION update_user_level();

-- Create function to update daily streak
CREATE OR REPLACE FUNCTION update_daily_streak()
RETURNS TRIGGER AS $$
DECLARE
  last_login_date DATE;
  current_date DATE;
BEGIN
  -- Get dates without time
  last_login_date := DATE(NEW.last_login);
  current_date := CURRENT_DATE;
  
  -- If last login was yesterday, increment streak
  IF last_login_date = current_date - INTERVAL '1 day' THEN
    NEW.daily_streak := NEW.daily_streak + 1;
  -- If last login was not yesterday and not today, reset streak
  ELSIF last_login_date < current_date - INTERVAL '1 day' THEN
    NEW.daily_streak := 1;
  END IF;
  
  -- Update last login to current timestamp
  NEW.last_login := NOW();
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for daily streak updates
CREATE TRIGGER update_streak_trigger
BEFORE UPDATE OF last_login ON public.employee_progress
FOR EACH ROW
EXECUTE FUNCTION update_daily_streak();
