import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { SignOutButton } from "@/components/sign-out-button"

export default async function SuperAdminPage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect("/signin")
  }

  if (user.role !== "admin") {
    redirect("/dashboard")
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <h1 className="text-xl font-bold">Hack Shield Admin</h1>
          <div className="flex items-center gap-4">
            <p className="text-sm text-muted-foreground">Admin: {user.name}</p>
            <SignOutButton />
          </div>
        </div>
      </header>
      <main className="flex-1 container py-10">
        <div className="rounded-lg border bg-card p-8 shadow-sm">
          <h2 className="text-2xl font-bold mb-6">Super Admin Dashboard</h2>
          <p className="mb-6">
            This is a placeholder admin dashboard. In a real application, you would have access to:
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-md border p-6">
              <h3 className="text-xl font-medium mb-4">Organization Management</h3>
              <ul className="space-y-2">
                <li>• User management</li>
                <li>• Department configuration</li>
                <li>• Training assignment</li>
                <li>• Progress reporting</li>
              </ul>
            </div>
            <div className="rounded-md border p-6">
              <h3 className="text-xl font-medium mb-4">Content Management</h3>
              <ul className="space-y-2">
                <li>• Challenge creation</li>
                <li>• Scenario builder</li>
                <li>• Learning path configuration</li>
                <li>• Gamification settings</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 text-sm text-muted-foreground">
            <p>
              Note: This is a demo admin interface. In a production environment, additional security measures would be
              implemented.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
