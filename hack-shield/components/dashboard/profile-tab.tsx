import { Card, CardContent } from "@/components/ui/card"

interface ProfileTabProps {
  user: any
  userProgress: any
}

export default function ProfileTab({ user, userProgress }: ProfileTabProps) {
  // Format date to a readable format
  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A"
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Profile</h1>
        <p className="text-purple-200">Manage your account settings and preferences</p>
      </div>

      <Card className="bg-purple-800/30 border-purple-500/20">
        <CardContent className="p-8">
          <h2 className="text-2xl font-bold text-white mb-8">User Profile</h2>

          <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
            {/* Avatar */}
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 rounded-full bg-purple-600 flex items-center justify-center mb-4">
                <span className="text-white font-bold text-5xl">{user.avatar || user.name?.charAt(0) || "U"}</span>
              </div>
              <h3 className="text-xl font-bold text-white">{user.name}</h3>
              <p className="text-purple-200">{user.username}</p>
            </div>

            {/* User Details */}
            <div className="flex-1 space-y-6">
              <div>
                <h4 className="text-purple-200 mb-2">Full Name</h4>
                <p className="text-white text-lg">{user.name}</p>
              </div>

              <div>
                <h4 className="text-purple-200 mb-2">Department</h4>
                <p className="text-white text-lg">{user.department}</p>
              </div>

              <div>
                <h4 className="text-purple-200 mb-2">Email</h4>
                <p className="text-white text-lg">{user.email}</p>
              </div>

              <div>
                <h4 className="text-purple-200 mb-2">Join Date</h4>
                <p className="text-white text-lg">{formatDate(user.joinDate)}</p>
              </div>

              <div>
                <h4 className="text-purple-200 mb-2">Security Level</h4>
                <p className="text-white text-lg">Level {userProgress?.level || user.level || 1}</p>
              </div>

              <div>
                <h4 className="text-purple-200 mb-2">Experience Points</h4>
                <p className="text-white text-lg">{userProgress?.xp || user.xp || 0} XP</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
