"use client"

import { useCallback } from "react"
import { useToast } from "@/components/ui/use-toast"

interface ErrorHandlerOptions {
  showToast?: boolean
  logError?: boolean
  fallbackMessage?: string
}

export function useErrorHandler() {
  const { toast } = useToast()

  const handleError = useCallback(
    (error: Error | unknown, options: ErrorHandlerOptions = {}) => {
      const { showToast = true, logError = true, fallbackMessage = "An unexpected error occurred" } = options

      // Log error
      if (logError) {
        console.error("Error handled:", error)
      }

      // Show user-friendly message
      if (showToast) {
        const message = error instanceof Error ? error.message : fallbackMessage

        toast({
          title: "Error",
          description: message,
          variant: "destructive",
        })
      }

      // In production, send to error tracking service
      if (process.env.NODE_ENV === "production") {
        // Example: sendToErrorTracking(error)
      }
    },
    [toast],
  )

  const handleAsyncError = useCallback(async <T>(\
    asyncFn: () => Promise<T>,
    options: ErrorHandlerOptions = {}
  ): Promise<T | null> => {
  try {
    return await asyncFn()
  } catch (error) {
    handleError(error, options)
    return null
  }
}
, [handleError])

return {
    handleError,
    handleAsyncError,
  }
}
