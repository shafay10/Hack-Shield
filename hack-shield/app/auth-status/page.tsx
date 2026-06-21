"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { isAuthenticated, getCurrentUser, logout, directLogin } from "@/lib/simple-auth"
import Link from "next/link"

export default function AuthStatusPage() {
  const [authStatus, setAuthStatus] = useState<{
    isAuthenticated: boolean
    user: any | null
    sessionData: string | null
  }>({
    isAuthenticated: false,
    user: null,
    sessionData: null,
  })

  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    // Check authentication status
    const checkAuth = () => {
      const authenticated = isAuthenticated()
      const user = getCurrentUser()

      let sessionData = null
      try {
        if (typeof window !== "undefined") {
          sessionData = localStorage.getItem("hackshield_session")
        }
      } catch (error) {
        console.error("Error reading session data:", error)
      }

      setAuthStatus({
        isAuthenticated: authenticated,
        user,
        sessionData,
      })
    }

    checkAuth()
  }, [refreshKey])

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1)
  }

  const handleClearStorage = () => {
    try {
      localStorage.clear()
      console.log("Local storage cleared")
      handleRefresh()
    } catch (error) {
      console.error("Error clearing storage:", error)
    }
  }

  const handleLogout = () => {
    logout()
    handleRefresh()
  }

  const handleDirectLogin = (id: string) => {
    directLogin(id)
    handleRefresh()
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Authentication Status</h1>

        <div className="grid gap-6">
          {/* Authentication Status */}
          <Card>
            <CardHeader>
              <CardTitle>Authentication Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">Status:</span>
                  <span
                    className={`px-2 py-1 rounded text-white ${authStatus.isAuthenticated ? "bg-green-500" : "bg-red-500"}`}
                  >
                    {authStatus.isAuthenticated ? "Authenticated" : "Not Authenticated"}
                  </span>
                </div>

                {authStatus.user && (
                  <div className="border rounded-lg p-4 bg-gray-50">
                    <h3 className="font-semibold mb-2">User Data:</h3>
                    <pre className="bg-gray-100 p-3 rounded text-sm overflow-auto">
                      {JSON.stringify(authStatus.user, null, 2)}
                    </pre>
                  </div>
                )}

                {authStatus.sessionData && (
                  <div className="border rounded-lg p-4 bg-gray-50">
                    <h3 className="font-semibold mb-2">Session Data:</h3>
                    <pre className="bg-gray-100 p-3 rounded text-sm overflow-auto max-h-60">
                      {JSON.stringify(JSON.parse(authStatus.sessionData), null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            </CardContent>
            <CardFooter className="flex gap-2 flex-wrap">
              <Button onClick={handleRefresh} variant="outline">
                Refresh Status
              </Button>
              <Button onClick={handleLogout} variant="destructive">
                Logout
              </Button>
              <Button onClick={handleClearStorage} variant="destructive">
                Clear Storage
              </Button>
            </CardFooter>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                <div>
                  <h3 className="font-semibold mb-2">Direct Login:</h3>
                  <div className="flex flex-wrap gap-2">
                    <Button onClick={() => handleDirectLogin("1")} variant="outline" size="sm">
                      Login as Dua (IT)
                    </Button>
                    <Button onClick={() => handleDirectLogin("2")} variant="outline" size="sm">
                      Login as Muhammad (Finance)
                    </Button>
                    <Button onClick={() => handleDirectLogin("3")} variant="outline" size="sm">
                      Login as Tehreem (Marketing)
                    </Button>
                    <Button onClick={() => handleDirectLogin("admin1")} variant="outline" size="sm">
                      Login as Admin
                    </Button>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Navigation:</h3>
                  <div className="flex flex-wrap gap-2">
                    <Link href="/">
                      <Button variant="outline" size="sm">
                        Home
                      </Button>
                    </Link>
                    <Link href="/employee-login">
                      <Button variant="outline" size="sm">
                        Employee Login
                      </Button>
                    </Link>
                    <Link href="/employee-dashboard">
                      <Button variant="outline" size="sm">
                        Employee Dashboard
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
