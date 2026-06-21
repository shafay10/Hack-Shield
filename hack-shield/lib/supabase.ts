import { createClient } from "@supabase/supabase-js"
import type { Database } from "@/types/supabase"

// Try to get environment variables, fall back to hardcoded values if not available
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://yyuasdsprlukfnmxshbg.supabase.co"
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl5dWFzZHNwcmx1a2ZubXhzaGJnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDY0NDg3NjQsImV4cCI6MjA2MjAyNDc2NH0.zzbvVjoCt7KS3CwUwr1bkLC2m7VP0_FE-If2VQAQVhM"

// Create Supabase client
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey)

// Helper function to check if Supabase is properly configured
export function isSupabaseConfigured(): boolean {
  return !!supabaseUrl && !!supabaseAnonKey
}
