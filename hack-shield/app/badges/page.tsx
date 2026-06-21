import { BadgesDisplay } from "@/components/dashboard/badges-display"

export default function BadgesPage() {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold text-white mb-6">Your Security Badges</h1>
      <BadgesDisplay />
    </div>
  )
}
