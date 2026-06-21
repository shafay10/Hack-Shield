"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Activity, Clock, Database, Wifi } from "lucide-react"

interface PerformanceMetrics {
  loadTime: number
  renderTime: number
  memoryUsage: number
  connectionType: string
  isOnline: boolean
}

export function PerformanceMonitor() {
  const [metrics, setMetrics] = useState<PerformanceMetrics | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const measurePerformance = () => {
      const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming
      const memory = (performance as any).memory

      const metrics: PerformanceMetrics = {
        loadTime: Math.round(navigation.loadEventEnd - navigation.navigationStart),
        renderTime: Math.round(navigation.domContentLoadedEventEnd - navigation.navigationStart),
        memoryUsage: memory ? Math.round(memory.usedJSHeapSize / 1024 / 1024) : 0,
        connectionType: (navigator as any).connection?.effectiveType || "unknown",
        isOnline: navigator.onLine,
      }

      setMetrics(metrics)
    }

    // Measure after page load
    if (document.readyState === "complete") {
      measurePerformance()
    } else {
      window.addEventListener("load", measurePerformance)
    }

    // Show monitor in development or when explicitly enabled
    setIsVisible(process.env.NODE_ENV === "development" || localStorage.getItem("show-performance") === "true")

    return () => window.removeEventListener("load", measurePerformance)
  }, [])

  if (!isVisible || !metrics) return null

  const getPerformanceColor = (value: number, thresholds: [number, number]) => {
    if (value <= thresholds[0]) return "bg-green-500"
    if (value <= thresholds[1]) return "bg-yellow-500"
    return "bg-red-500"
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Card className="w-64 bg-black/80 backdrop-blur-sm border-gray-600">
        <CardHeader className="pb-2">
          <CardTitle className="text-white text-sm flex items-center gap-2">
            <Activity className="h-4 w-4" />
            Performance Monitor
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-xs">
          <div className="flex justify-between items-center">
            <span className="text-gray-300 flex items-center gap-1">
              <Clock className="h-3 w-3" />
              Load Time
            </span>
            <Badge className={getPerformanceColor(metrics.loadTime, [1000, 3000])}>{metrics.loadTime}ms</Badge>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-gray-300 flex items-center gap-1">
              <Activity className="h-3 w-3" />
              Render Time
            </span>
            <Badge className={getPerformanceColor(metrics.renderTime, [500, 1500])}>{metrics.renderTime}ms</Badge>
          </div>

          {metrics.memoryUsage > 0 && (
            <div className="flex justify-between items-center">
              <span className="text-gray-300 flex items-center gap-1">
                <Database className="h-3 w-3" />
                Memory
              </span>
              <Badge className={getPerformanceColor(metrics.memoryUsage, [50, 100])}>{metrics.memoryUsage}MB</Badge>
            </div>
          )}

          <div className="flex justify-between items-center">
            <span className="text-gray-300 flex items-center gap-1">
              <Wifi className="h-3 w-3" />
              Connection
            </span>
            <Badge variant={metrics.isOnline ? "default" : "destructive"}>{metrics.connectionType}</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
