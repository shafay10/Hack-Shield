"use client"

import { useState, useEffect } from "react"
import { LoginForm } from "@/components/login-form"
import { isSupabaseConfigured } from "@/lib/supabase"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"

export default function LoginPage() {
  const [isConfigured, setIsConfigured] = useState<boolean | null>(null)

  useEffect(() => {
    setIsConfigured(isSupabaseConfigured())
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-100 to-indigo-100">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-lg">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">Hack Shield</h1>
          <p className="mt-2 text-gray-600">Sign in to your account</p>
        </div>

        {isConfigured === false && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Configuration Error</AlertTitle>
            <AlertDescription>
              Supabase environment variables are missing. Please make sure NEXT_PUBLIC_SUPABASE_URL and
              NEXT_PUBLIC_SUPABASE_ANON_KEY are properly set in your environment.
            </AlertDescription>
          </Alert>
        )}

        {isConfigured !== false && <LoginForm />}
      </div>
    </div>
  )
}
