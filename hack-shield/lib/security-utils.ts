"use client"

// Input sanitization
export function sanitizeInput(input: string): string {
  if (typeof input !== "string") return ""

  return input
    .replace(/[<>]/g, "") // Remove potential HTML tags
    .replace(/javascript:/gi, "") // Remove javascript: protocols
    .replace(/on\w+=/gi, "") // Remove event handlers
    .trim()
}

// Email validation
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Password strength validation
export function validatePasswordStrength(password: string): {
  isValid: boolean
  errors: string[]
  score: number
} {
  const errors: string[] = []
  let score = 0

  if (password.length < 8) {
    errors.push("Password must be at least 8 characters long")
  } else {
    score += 1
  }

  if (!/[a-z]/.test(password)) {
    errors.push("Password must contain at least one lowercase letter")
  } else {
    score += 1
  }

  if (!/[A-Z]/.test(password)) {
    errors.push("Password must contain at least one uppercase letter")
  } else {
    score += 1
  }

  if (!/\d/.test(password)) {
    errors.push("Password must contain at least one number")
  } else {
    score += 1
  }

  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push("Password must contain at least one special character")
  } else {
    score += 1
  }

  return {
    isValid: errors.length === 0,
    errors,
    score,
  }
}

// Generate CSRF token
export function generateCSRFToken(): string {
  const array = new Uint8Array(32)
  crypto.getRandomValues(array)
  return Array.from(array, (byte) => byte.toString(16).padStart(2, "0")).join("")
}

// Validate CSRF token
export function validateCSRFToken(token: string, storedToken: string): boolean {
  return token === storedToken && token.length === 64
}

// Rate limiting helper
class RateLimiter {
  private attempts: Map<string, { count: number; resetTime: number }> = new Map()

  isAllowed(identifier: string, maxAttempts = 5, windowMs: number = 15 * 60 * 1000): boolean {
    const now = Date.now()
    const record = this.attempts.get(identifier)

    if (!record || now > record.resetTime) {
      this.attempts.set(identifier, { count: 1, resetTime: now + windowMs })
      return true
    }

    if (record.count >= maxAttempts) {
      return false
    }

    record.count++
    return true
  }

  getRemainingTime(identifier: string): number {
    const record = this.attempts.get(identifier)
    if (!record) return 0

    return Math.max(0, record.resetTime - Date.now())
  }

  reset(identifier: string) {
    this.attempts.delete(identifier)
  }
}

export const rateLimiter = new RateLimiter()

// Content Security Policy helpers
export function createCSPNonce(): string {
  const array = new Uint8Array(16)
  crypto.getRandomValues(array)
  return btoa(String.fromCharCode(...array))
}

// Secure session storage
export class SecureStorage {
  private static encrypt(data: string, key: string): string {
    // Simple XOR encryption for demo - use proper encryption in production
    let result = ""
    for (let i = 0; i < data.length; i++) {
      result += String.fromCharCode(data.charCodeAt(i) ^ key.charCodeAt(i % key.length))
    }
    return btoa(result)
  }

  private static decrypt(encryptedData: string, key: string): string {
    try {
      const data = atob(encryptedData)
      let result = ""
      for (let i = 0; i < data.length; i++) {
        result += String.fromCharCode(data.charCodeAt(i) ^ key.charCodeAt(i % key.length))
      }
      return result
    } catch {
      return ""
    }
  }

  static setItem(key: string, value: string, encryptionKey = "hackshield-key") {
    if (typeof window === "undefined") return

    try {
      const encrypted = this.encrypt(value, encryptionKey)
      localStorage.setItem(key, encrypted)
    } catch (error) {
      console.error("Error storing secure data:", error)
    }
  }

  static getItem(key: string, encryptionKey = "hackshield-key"): string | null {
    if (typeof window === "undefined") return null

    try {
      const encrypted = localStorage.getItem(key)
      if (!encrypted) return null

      return this.decrypt(encrypted, encryptionKey)
    } catch (error) {
      console.error("Error retrieving secure data:", error)
      return null
    }
  }

  static removeItem(key: string) {
    if (typeof window === "undefined") return
    localStorage.removeItem(key)
  }
}

// Audit logging
interface AuditEvent {
  timestamp: number
  userId: string
  action: string
  details: Record<string, any>
  ipAddress?: string
  userAgent?: string
}

class AuditLogger {
  private events: AuditEvent[] = []
  private readonly MAX_EVENTS = 1000

  log(userId: string, action: string, details: Record<string, any> = {}) {
    const event: AuditEvent = {
      timestamp: Date.now(),
      userId,
      action,
      details,
      userAgent: typeof navigator !== "undefined" ? navigator.userAgent : undefined,
    }

    this.events.push(event)

    // Keep only the most recent events
    if (this.events.length > this.MAX_EVENTS) {
      this.events = this.events.slice(-this.MAX_EVENTS)
    }

    // In production, send to audit service
    if (process.env.NODE_ENV === "production") {
      // Example: sendToAuditService(event)
    }
  }

  getEvents(userId?: string): AuditEvent[] {
    if (userId) {
      return this.events.filter((event) => event.userId === userId)
    }
    return [...this.events]
  }

  exportEvents(): string {
    return JSON.stringify(this.events, null, 2)
  }
}

export const auditLogger = new AuditLogger()
