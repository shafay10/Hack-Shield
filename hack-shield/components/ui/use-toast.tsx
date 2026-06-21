"use client"

import type React from "react"

import { useState, createContext, useContext } from "react"

// Define the toast type
type ToastProps = {
  title: string
  description?: string
  variant?: "default" | "destructive" | "success"
}

// Create a context for the toast
const ToastContext = createContext<{
  toast: (props: ToastProps) => void
  toasts: ToastProps[]
  removeToast: (index: number) => void
}>({
  toast: () => {},
  toasts: [],
  removeToast: () => {},
})

// Create a provider component
export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [toasts, setToasts] = useState<ToastProps[]>([])

  const toast = (props: ToastProps) => {
    setToasts((prev) => [...prev, props])
    // Remove the toast after 5 seconds
    setTimeout(() => {
      setToasts((prev) => prev.slice(1))
    }, 5000)
  }

  const removeToast = (index: number) => {
    setToasts((prev) => prev.filter((_, i) => i !== index))
  }

  return <ToastContext.Provider value={{ toast, toasts, removeToast }}>{children}</ToastContext.Provider>
}

// Create a hook to use the toast
export const useToast = () => {
  const context = useContext(ToastContext)
  if (context === undefined) {
    throw new Error("useToast must be used within a ToastProvider")
  }
  return context
}
