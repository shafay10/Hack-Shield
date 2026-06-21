"use client"

import { useState, useEffect } from "react"
import { supabase } from "@/lib/supabase"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { CheckCircle2, XCircle, RefreshCw, AlertCircle } from "lucide-react"

export function SupabaseStatus() {
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading")
  const [message, setMessage] = useState<string>("")
  const [details, setDetails] = useState<any>(null)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const testConnection = async () => {
    setStatus("loading")
    setMessage("Testing connection to Supabase...")
    setIsRefreshing(true)

    try {
      // Test if we can query the organizations table
      const { data, error } = await supabase.from("organizations").select("*").limit(1)

      if (error) {
        console.error("Supabase connection error:", error)
        setStatus("error")
        setMessage(`Connection failed: ${error.message}`)
        setDetails(error)
      } else {
        console.log("Supabase connection successful:", data)
        setStatus("success")
        setMessage("Successfully connected to Supabase!")
        setDetails({
          tables: ["organizations", "employees", "badges", "employee_badges"],
          recordsRetrieved: data.length,
          sample: data.length > 0 ? data[0] : null,
        })
      }
    } catch (err: any) {
      console.error("Error testing Supabase connection:", err)
      setStatus("error")
      setMessage(`Connection error: ${err.message || "Unknown error"}`)
      setDetails(err)
    } finally {
      setIsRefreshing(false)
    }
  }

  useEffect(() => {
    testConnection()
  }, [])

  return (
    <div className="space-y-4">
      {status === "loading" && (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Connecting...</AlertTitle>
          <AlertDescription>Testing connection to Supabase...</AlertDescription>
        </Alert>
      )}

      {status === "success" && (
        <Alert className="border-green-500 bg-green-50">
          <CheckCircle2 className="h-4 w-4 text-green-500" />
          <AlertTitle className="text-green-700">Connection Successful</AlertTitle>
          <AlertDescription className="text-green-600">
            {message}
            {details && details.sample && (
              <div className="mt-2">
                <p className="font-semibold">Available tables:</p>
                <ul className="list-disc pl-5">
                  {details.tables.map((table: string) => (
                    <li key={table}>{table}</li>
                  ))}
                </ul>
                {details.sample && (
                  <div className="mt-2">
                    <p className="font-semibold">Sample data:</p>
                    <pre className="bg-green-100 p-2 rounded text-xs overflow-auto max-h-40">
                      {JSON.stringify(details.sample, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            )}
          </AlertDescription>
        </Alert>
      )}

      {status === "error" && (
        <Alert variant="destructive">
          <XCircle className="h-4 w-4" />
          <AlertTitle>Connection Failed</AlertTitle>
          <AlertDescription>
            {message}
            {details && (
              <pre className="bg-red-100 text-red-800 p-2 rounded text-xs overflow-auto max-h-40 mt-2">
                {JSON.stringify(details, null, 2)}
              </pre>
            )}
            <div className="mt-2">
              <p className="font-semibold">Troubleshooting steps:</p>
              <ol className="list-decimal pl-5">
                <li>Check that your .env.local file contains the correct Supabase URL and anon key</li>
                <li>Verify that your Supabase project is active</li>
                <li>Ensure that the required tables exist in your Supabase database</li>
                <li>Check if you need to run the SQL migrations</li>
              </ol>
            </div>
          </AlertDescription>
        </Alert>
      )}

      <div className="flex justify-end">
        <Button onClick={testConnection} disabled={isRefreshing} variant="outline" size="sm">
          {isRefreshing ? (
            <>
              <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
              Refreshing...
            </>
          ) : (
            <>
              <RefreshCw className="mr-2 h-4 w-4" />
              Refresh Connection
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
