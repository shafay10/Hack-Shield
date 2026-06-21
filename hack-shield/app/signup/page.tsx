import Link from "next/link"
import { SignUpForm } from "@/components/signup-form"

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen flex-col purple-gradient">
      <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12">
        <Link href="/" className="mb-8 flex items-center gap-2 text-xl font-bold text-white">
          <div className="flex h-10 w-10 items-center justify-center rounded-md">
            <img src="/images/hack-shield-logo.png" alt="Hack Shield Logo" className="h-10 w-10" />
          </div>
          <span>Hack Shield</span>
        </Link>
        <div className="w-full max-w-md space-y-6">
          <div className="space-y-2 text-center">
            <h1 className="text-3xl font-bold text-white">Create an Admin account</h1>
            <p className="text-purple-200">Enter your information to get started</p>
          </div>

          <div className="bg-purple-800/30 p-4 rounded-lg border border-purple-500/30 mb-6">
            <h3 className="text-white font-medium mb-2">Demo Admin Credentials:</h3>
            <div className="text-purple-200 text-sm space-y-1">
              <p>
                <span className="text-purple-300 font-medium">Email:</span> shieldhack696@gmail.com
              </p>
              <p>
                <span className="text-purple-300 font-medium">Password:</span> HackShield@123
              </p>
            </div>
            <p className="text-xs text-purple-300 mt-2">Use these credentials to sign in as an admin</p>
          </div>

          <SignUpForm />
          <div className="text-center text-sm">
            <p className="text-purple-200">
              Already have an account?{" "}
              <Link href="/signin" className="text-purple-300 hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
