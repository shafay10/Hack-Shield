export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      organizations: {
        Row: {
          id: string
          name: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          created_at?: string
        }
      }
      employees: {
        Row: {
          id: string
          full_name: string
          username: string
          password_hash: string
          department: "IT" | "HR" | "Finance" | "Marketing"
          organization_id: string
          created_at: string
          avatar_url: string | null
        }
        Insert: {
          id?: string
          full_name: string
          username: string
          password_hash: string
          department: "IT" | "HR" | "Finance" | "Marketing"
          organization_id: string
          created_at?: string
          avatar_url?: string | null
        }
        Update: {
          id?: string
          full_name?: string
          username?: string
          password_hash?: string
          department?: "IT" | "HR" | "Finance" | "Marketing"
          organization_id?: string
          created_at?: string
          avatar_url?: string | null
        }
      }
      employee_progress: {
        Row: {
          id: string
          employee_id: string
          xp: number
          level: number
          correct_answers: number
          updated_at: string
        }
        Insert: {
          id?: string
          employee_id: string
          xp?: number
          level?: number
          correct_answers?: number
          updated_at?: string
        }
        Update: {
          id?: string
          employee_id?: string
          xp?: number
          level?: number
          correct_answers?: number
          updated_at?: string
        }
      }
      badges: {
        Row: {
          id: string
          name: string
          description: string
          image_url: string | null
          requirement_type: string
          requirement_value: number
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          description: string
          image_url?: string | null
          requirement_type: string
          requirement_value: number
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string
          image_url?: string | null
          requirement_type?: string
          requirement_value?: number
          created_at?: string
        }
      }
      employee_badges: {
        Row: {
          id: string
          employee_id: string
          badge_id: string
          earned_at: string
        }
        Insert: {
          id?: string
          employee_id: string
          badge_id: string
          earned_at?: string
        }
        Update: {
          id?: string
          employee_id?: string
          badge_id?: string
          earned_at?: string
        }
      }
      challenges: {
        Row: {
          id: string
          title: string
          description: string
          department: string | null
          difficulty: string
          xp_reward: number
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          description: string
          department?: string | null
          difficulty: string
          xp_reward: number
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string
          department?: string | null
          difficulty?: string
          xp_reward?: number
          created_at?: string
        }
      }
      employee_challenges: {
        Row: {
          id: string
          employee_id: string
          challenge_id: string
          completed_at: string
        }
        Insert: {
          id?: string
          employee_id: string
          challenge_id: string
          completed_at?: string
        }
        Update: {
          id?: string
          employee_id?: string
          challenge_id?: string
          completed_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      authenticate_employee: {
        Args: {
          p_username: string
          p_password: string
        }
        Returns: {
          id: string
          full_name: string
          username: string
          department: string
          organization_id: string
          avatar_url: string | null
        }[]
      }
      add_employee: {
        Args: {
          p_full_name: string
          p_username: string
          p_password: string
          p_department: string
          p_organization_id: string
        }
        Returns: string
      }
      update_employee_xp: {
        Args: {
          p_employee_id: string
          p_xp_earned: number
        }
        Returns: {
          new_xp: number
          new_level: number
          leveled_up: boolean
        }[]
      }
      check_and_award_badges: {
        Args: {
          p_employee_id: string
        }
        Returns: {
          badge_id: string
          badge_name: string
          badge_description: string
          badge_image_url: string | null
        }[]
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
