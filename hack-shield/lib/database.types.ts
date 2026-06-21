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
        Relationships: []
      }
      users: {
        Row: {
          id: string
          user_id: string
          organization_id: string
          role: "admin" | "employee"
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          organization_id: string
          role: "admin" | "employee"
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          organization_id?: string
          role?: "admin" | "employee"
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "users_organization_id_fkey"
            columns: ["organization_id"]
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "users_user_id_fkey"
            columns: ["user_id"]
            referencedRelation: "auth.users"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {}
    Functions: {
      get_organizations: {
        Args: Record<string, never>
        Returns: { id: string; name: string }[]
      }
    }
    Enums: {
      user_role: "admin" | "employee"
    }
  }
}
