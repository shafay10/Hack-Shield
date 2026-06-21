"use client"
import type { Challenge, Department, EmployeeProgress } from "@/types"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Flashcard } from "./flashcard"

interface ChallengesPanelProps {
  challenges: Challenge[]
  progress: EmployeeProgress
  selectedDepartment: Department
  setSelectedDepartment: (department: Department) => void
  onStartChallenge: (challengeId: string) => void
}

export function ChallengesPanel({
  challenges,
  progress,
  selectedDepartment,
  setSelectedDepartment,
  onStartChallenge,
}: ChallengesPanelProps) {
  const departments: Department[] = ["HR", "IT", "Finance", "Marketing"]

  return (
    <div className="flex-1 overflow-hidden">
      <h2 className="text-2xl font-bold mb-4">Security Challenges</h2>

      <Tabs
        defaultValue={selectedDepartment}
        value={selectedDepartment}
        onValueChange={(value) => setSelectedDepartment(value as Department)}
        className="w-full"
      >
        <TabsList className="grid grid-cols-4 mb-6">
          {departments.map((dept) => (
            <TabsTrigger
              key={dept}
              value={dept}
              className="data-[state=active]:bg-purple-600 data-[state=active]:text-white"
            >
              {dept}
            </TabsTrigger>
          ))}
        </TabsList>

        {departments.map((dept) => (
          <TabsContent key={dept} value={dept} className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {challenges
                .filter((challenge) => challenge.department === dept)
                .map((challenge) => (
                  <Flashcard
                    key={challenge.id}
                    challenge={challenge}
                    progress={progress}
                    onStartChallenge={onStartChallenge}
                  />
                ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
