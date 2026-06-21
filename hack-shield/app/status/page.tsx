"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, XCircle, AlertCircle } from "lucide-react"

export default function StatusPage() {
  const [status, setStatus] = useState({
    appLoaded: true,
    localStorage: false,
    userSession: false,
    sessionData: null,
  })

  useEffect(() => {
    checkStatus()
  }, [])

  const checkStatus = () => {
    try {
      // Check localStorage
      const hasLocalStorage = typeof window !== "undefined" && window.localStorage

      // Check user session
      const userJson = hasLocalStorage ? localStorage.getItem("hackshield_user") : null
      const userData = userJson ? JSON.parse(userJson) : null

      setStatus({
        appLoaded: true,
        localStorage: hasLocalStorage,
        userSession: !!userData,
        sessionData: userData,
      })
    } catch (error) {
      console.error("Status check error:", error)
    }
  }

  const clearSession = () => {
    try {
      localStorage.removeItem("hackshield_user")
      localStorage.removeItem("employee_session")
      checkStatus()
    } catch (error) {
      console.error("Error clearing session:", error)
    }
  }

  const goToQuickLogin = () => {
    window.location.href = "/quick-login"
  }

  const goToHomepage = () => {
    window.location.href = "/"
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-2xl">System Status</CardTitle>
          <p className="text-gray-500">Check the current status of the application</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2">
                {status.appLoaded ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-500" />
                )}
                <span className="font-medium">Application Loaded</span>
              </div>
              <span className={status.appLoaded ? "text-green-500" : "text-red-500"}>
                {status.appLoaded ? "OK" : "Failed"}
              </span>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2">
                {status.localStorage ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-500" />
                )}
                <span className="font-medium">LocalStorage Access</span>
              </div>
              <span className={status.localStorage ? "text-green-500" : "text-red-500"}>
                {status.localStorage ? "Available" : "Unavailable"}
              </span>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2">
                {status.userSession ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-yellow-500" />
                )}
                <span className="font-medium">User Session</span>
              </div>
              <span className={status.userSession ? "text-green-500" : "text-yellow-500"}>
                {status.userSession ? "Active" : "Not Found"}
              </span>
            </div>
          </div>

          {status.sessionData && (
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
              <h3 className="font-medium text-blue-900 mb-2">Session Data:</h3>
              <pre className="text-xs bg-white p-3 rounded border border-blue-100 overflow-auto max-h-40">
                {JSON.stringify(status.sessionData, null, 2)}
              </pre>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            <Button onClick={checkStatus} variant="outline">
              Refresh Status
            </Button>

            <Button onClick={clearSession} variant="outline" className="border-red-300 text-red-600 hover:bg-red-50">
              Clear Session
            </Button>

            <Button onClick={goToQuickLogin} className="bg-blue-600 hover:bg-blue-700">
              Go to Quick Login
            </Button>

            <Button onClick={goToHomepage} className="bg-purple-600 hover:bg-purple-700">
              Go to Homepage
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
