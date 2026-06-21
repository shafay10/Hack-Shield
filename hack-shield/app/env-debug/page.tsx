export default function EnvDebugPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="w-full max-w-2xl space-y-8 bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold">Environment Variables Debug</h1>

        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Environment Variables</h2>
          <div className="bg-gray-50 p-4 rounded-md">
            <p className="font-mono text-sm break-all">
              NEXT_PUBLIC_SUPABASE_URL: {process.env.NEXT_PUBLIC_SUPABASE_URL || "Not set"}
            </p>
            <p className="font-mono text-sm break-all">
              NEXT_PUBLIC_SUPABASE_ANON_KEY:{" "}
              {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
                ? `${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY.substring(0, 10)}...`
                : "Not set"}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Troubleshooting Steps</h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Verify .env.local is in the root directory</li>
            <li>Restart the development server</li>
            <li>Check for syntax errors in .env.local</li>
            <li>Try setting variables directly in the command line</li>
            <li>Check if Next.js is configured to load environment variables</li>
          </ol>
        </div>
      </div>
    </div>
  )
}
