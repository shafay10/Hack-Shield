import { SupabaseStatus } from "@/components/supabase-status"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { EnvCheck } from "@/components/env-check"

export default function SupabaseTestPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-100 to-indigo-100 p-6">
      <div className="w-full max-w-2xl space-y-8 bg-white p-8 rounded-lg shadow-lg">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Supabase Connection Test</h1>
          <p className="mt-2 text-gray-600">Verify your Supabase environment variables and connection</p>
        </div>

        <EnvCheck />

        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Connection Status</h2>
          <SupabaseStatus />
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Environment Variables</h2>
          <div className="bg-gray-50 p-4 rounded-md">
            <p className="font-mono text-sm break-all">
              NEXT_PUBLIC_SUPABASE_URL:{" "}
              {process.env.NEXT_PUBLIC_SUPABASE_URL
                ? `${process.env.NEXT_PUBLIC_SUPABASE_URL.substring(0, 8)}...`
                : "Not set"}
            </p>
            <p className="font-mono text-sm break-all">
              NEXT_PUBLIC_SUPABASE_ANON_KEY:{" "}
              {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
                ? `${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY.substring(0, 8)}...`
                : "Not set"}
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <div className="flex justify-between">
            <Link href="/">
              <Button variant="outline">Back to Home</Button>
            </Link>
            <Link href="/login">
              <Button>Go to Login</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
