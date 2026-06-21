"use client"

interface UserProgress {
  userId: string
  completedQuestions: string[]
  completedSimulations: string[]
  xp: number
  level: number
  badges: string[]
  lastActivity: number
  departmentProgress: Record<
    string,
    {
      completed: number
      total: number
      xp: number
    }
  >
}

interface AppData {
  userProgress: Record<string, UserProgress>
  employees: any[]
  leaderboard: any[]
  version: string
  lastSync: number
}

class DataService {
  private static instance: DataService
  private readonly STORAGE_KEY = "hackshield_data"
  private readonly VERSION = "1.0.0"
  private data: AppData

  static getInstance(): DataService {
    if (!DataService.instance) {
      DataService.instance = new DataService()
    }
    return DataService.instance
  }

  private constructor() {
    this.data = this.loadData()
  }

  private loadData(): AppData {
    if (typeof window === "undefined") {
      return this.getDefaultData()
    }

    try {
      const stored = localStorage.getItem(this.STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)

        // Version check and migration
        if (parsed.version !== this.VERSION) {
          return this.migrateData(parsed)
        }

        return parsed
      }
    } catch (error) {
      console.error("Error loading data:", error)
    }

    return this.getDefaultData()
  }

  private getDefaultData(): AppData {
    return {
      userProgress: {},
      employees: [],
      leaderboard: [],
      version: this.VERSION,
      lastSync: Date.now(),
    }
  }

  private migrateData(oldData: any): AppData {
    // Handle data migration between versions
    console.log("Migrating data from version", oldData.version, "to", this.VERSION)

    const newData = this.getDefaultData()

    // Preserve user progress if it exists
    if (oldData.userProgress) {
      newData.userProgress = oldData.userProgress
    }

    // Preserve employees if they exist
    if (oldData.employees) {
      newData.employees = oldData.employees
    }

    this.saveData(newData)
    return newData
  }

  private saveData(data?: AppData) {
    if (typeof window === "undefined") return

    const dataToSave = data || this.data
    dataToSave.lastSync = Date.now()

    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(dataToSave))
    } catch (error) {
      console.error("Error saving data:", error)

      // Handle storage quota exceeded
      if (error instanceof DOMException && error.code === 22) {
        this.cleanupOldData()
        try {
          localStorage.setItem(this.STORAGE_KEY, JSON.stringify(dataToSave))
        } catch (retryError) {
          console.error("Failed to save data after cleanup:", retryError)
        }
      }
    }
  }

  private cleanupOldData() {
    // Remove old progress data (keep only last 30 days)
    const thirtyDaysAgo = Date.now() - 30 * 24 * 60 * 60 * 1000

    Object.keys(this.data.userProgress).forEach((userId) => {
      const progress = this.data.userProgress[userId]
      if (progress.lastActivity < thirtyDaysAgo) {
        delete this.data.userProgress[userId]
      }
    })
  }

  // User Progress Methods
  getUserProgress(userId: string): UserProgress {
    if (!this.data.userProgress[userId]) {
      this.data.userProgress[userId] = {
        userId,
        completedQuestions: [],
        completedSimulations: [],
        xp: 0,
        level: 1,
        badges: [],
        lastActivity: Date.now(),
        departmentProgress: {},
      }
      this.saveData()
    }

    return this.data.userProgress[userId]
  }

  updateUserProgress(userId: string, updates: Partial<UserProgress>) {
    const current = this.getUserProgress(userId)
    this.data.userProgress[userId] = {
      ...current,
      ...updates,
      lastActivity: Date.now(),
    }
    this.saveData()
  }

  addCompletedQuestion(userId: string, questionId: string, xpGained = 10) {
    const progress = this.getUserProgress(userId)

    if (!progress.completedQuestions.includes(questionId)) {
      progress.completedQuestions.push(questionId)
      progress.xp += xpGained
      progress.level = Math.floor(progress.xp / 100) + 1
      progress.lastActivity = Date.now()

      this.data.userProgress[userId] = progress
      this.saveData()
    }
  }

  addCompletedSimulation(userId: string, simulationId: string, xpGained = 30) {
    const progress = this.getUserProgress(userId)

    if (!progress.completedSimulations.includes(simulationId)) {
      progress.completedSimulations.push(simulationId)
      progress.xp += xpGained
      progress.level = Math.floor(progress.xp / 100) + 1
      progress.lastActivity = Date.now()

      this.data.userProgress[userId] = progress
      this.saveData()
    }
  }

  addBadge(userId: string, badgeId: string) {
    const progress = this.getUserProgress(userId)

    if (!progress.badges.includes(badgeId)) {
      progress.badges.push(badgeId)
      progress.lastActivity = Date.now()

      this.data.userProgress[userId] = progress
      this.saveData()
    }
  }

  // Employee Management
  addEmployee(employee: any) {
    this.data.employees.push(employee)
    this.saveData()
  }

  removeEmployee(employeeId: string) {
    this.data.employees = this.data.employees.filter((emp) => emp.id !== employeeId)
    delete this.data.userProgress[employeeId]
    this.saveData()
  }

  getEmployees() {
    return this.data.employees
  }

  // Leaderboard
  updateLeaderboard() {
    const leaderboard = Object.values(this.data.userProgress)
      .map((progress) => {
        const employee = this.data.employees.find((emp) => emp.id === progress.userId)
        return employee
          ? {
              ...employee,
              xp: progress.xp,
              level: progress.level,
              completedQuestions: progress.completedQuestions.length,
              completedSimulations: progress.completedSimulations.length,
            }
          : null
      })
      .filter(Boolean)
      .sort((a, b) => b.xp - a.xp)

    this.data.leaderboard = leaderboard
    this.saveData()
    return leaderboard
  }

  getLeaderboard() {
    return this.data.leaderboard
  }

  // Data Export/Import
  exportData(): string {
    return JSON.stringify(this.data, null, 2)
  }

  importData(jsonData: string): boolean {
    try {
      const imported = JSON.parse(jsonData)

      // Validate data structure
      if (imported.version && imported.userProgress && imported.employees) {
        this.data = imported
        this.saveData()
        return true
      }

      return false
    } catch (error) {
      console.error("Error importing data:", error)
      return false
    }
  }

  // Backup and Restore
  createBackup(): string {
    const backup = {
      ...this.data,
      backupDate: new Date().toISOString(),
    }
    return JSON.stringify(backup, null, 2)
  }

  restoreFromBackup(backupData: string): boolean {
    try {
      const backup = JSON.parse(backupData)
      delete backup.backupDate

      this.data = backup
      this.saveData()
      return true
    } catch (error) {
      console.error("Error restoring backup:", error)
      return false
    }
  }

  // Clear all data
  clearAllData() {
    this.data = this.getDefaultData()
    if (typeof window !== "undefined") {
      localStorage.removeItem(this.STORAGE_KEY)
    }
  }

  // Get storage usage info
  getStorageInfo() {
    if (typeof window === "undefined") return null

    const data = JSON.stringify(this.data)
    const sizeInBytes = new Blob([data]).size
    const sizeInKB = Math.round(sizeInBytes / 1024)

    return {
      sizeInBytes,
      sizeInKB,
      userCount: Object.keys(this.data.userProgress).length,
      employeeCount: this.data.employees.length,
      lastSync: new Date(this.data.lastSync).toLocaleString(),
    }
  }
}

export default DataService
