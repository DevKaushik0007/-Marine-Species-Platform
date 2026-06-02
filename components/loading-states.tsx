"use client"

import React from "react"
import { cn } from "@/lib/utils"
import { Waves, Loader2 } from "lucide-react"

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg" | "xl"
  variant?: "default" | "ocean" | "pulse" | "dots"
  className?: string
}

export function LoadingSpinner({ size = "md", variant = "default", className }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-6 h-6",
    lg: "w-8 h-8",
    xl: "w-12 h-12",
  }

  if (variant === "ocean") {
    return (
      <div className={cn("relative", sizeClasses[size], className)}>
        <div className="absolute inset-0 rounded-full border-2 border-teal-200 animate-ping" />
        <div className="absolute inset-0 rounded-full border-2 border-teal-500 border-t-transparent animate-spin" />
        <Waves className="absolute inset-0 w-full h-full text-teal-600 animate-pulse" />
      </div>
    )
  }

  if (variant === "pulse") {
    return (
      <div className={cn("flex space-x-1", className)}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={cn(
              "rounded-full bg-gradient-to-r from-teal-500 to-blue-500 animate-pulse",
              size === "sm" ? "w-2 h-2" : size === "lg" ? "w-4 h-4" : "w-3 h-3",
            )}
            style={{
              animationDelay: `${i * 0.2}s`,
              animationDuration: "1.4s",
            }}
          />
        ))}
      </div>
    )
  }

  if (variant === "dots") {
    return (
      <div className={cn("flex space-x-1", className)}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={cn(
              "rounded-full bg-teal-500 animate-bounce",
              size === "sm" ? "w-2 h-2" : size === "lg" ? "w-4 h-4" : "w-3 h-3",
            )}
            style={{
              animationDelay: `${i * 0.1}s`,
            }}
          />
        ))}
      </div>
    )
  }

  return <Loader2 className={cn("animate-spin text-teal-500", sizeClasses[size], className)} />
}

interface SkeletonProps {
  className?: string
  variant?: "default" | "card" | "text" | "avatar" | "species-card"
}

export function Skeleton({ className, variant = "default" }: SkeletonProps) {
  if (variant === "card") {
    return (
      <div className={cn("animate-pulse", className)}>
        <div className="bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-2xl p-6 space-y-4">
          <div className="h-4 bg-gray-300 rounded-lg w-3/4" />
          <div className="h-3 bg-gray-300 rounded-lg w-1/2" />
          <div className="space-y-2">
            <div className="h-2 bg-gray-300 rounded w-full" />
            <div className="h-2 bg-gray-300 rounded w-5/6" />
          </div>
        </div>
      </div>
    )
  }

  if (variant === "species-card") {
    return (
      <div className="animate-pulse bg-white/90 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-200/50">
        <div className="aspect-video bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 bg-[length:200%_100%] animate-shimmer" />
        <div className="p-6 space-y-4">
          <div className="space-y-2">
            <div className="h-5 bg-gray-300 rounded-lg w-3/4" />
            <div className="h-3 bg-gray-300 rounded-lg w-1/2" />
          </div>
          <div className="h-6 bg-gray-300 rounded-full w-24" />
          <div className="space-y-2">
            <div className="h-3 bg-gray-300 rounded w-full" />
            <div className="h-3 bg-gray-300 rounded w-2/3" />
          </div>
        </div>
      </div>
    )
  }

  if (variant === "text") {
    return (
      <div className={cn("animate-pulse space-y-2", className)}>
        <div className="h-4 bg-gray-300 rounded w-full" />
        <div className="h-4 bg-gray-300 rounded w-5/6" />
        <div className="h-4 bg-gray-300 rounded w-4/6" />
      </div>
    )
  }

  if (variant === "avatar") {
    return (
      <div className={cn("animate-pulse", className)}>
        <div className="w-12 h-12 bg-gray-300 rounded-full" />
      </div>
    )
  }

  return <div className={cn("animate-pulse bg-gray-300 rounded", className)} />
}

interface LoadingOverlayProps {
  isLoading: boolean
  children: React.ReactNode
  loadingText?: string
  variant?: "overlay" | "inline" | "replace"
  className?: string
}

export function LoadingOverlay({
  isLoading,
  children,
  loadingText = "Loading...",
  variant = "overlay",
  className,
}: LoadingOverlayProps) {
  if (variant === "replace" && isLoading) {
    return (
      <div className={cn("flex flex-col items-center justify-center p-8 space-y-4", className)}>
        <LoadingSpinner variant="ocean" size="lg" />
        <p className="text-sm text-muted-foreground font-medium">{loadingText}</p>
      </div>
    )
  }

  if (variant === "inline") {
    return (
      <div className={cn("relative", className)}>
        {children}
        {isLoading && (
          <div className="flex items-center justify-center p-4 space-x-2">
            <LoadingSpinner variant="dots" size="sm" />
            <span className="text-sm text-muted-foreground">{loadingText}</span>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className={cn("relative", className)}>
      {children}
      {isLoading && (
        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center z-50 rounded-2xl">
          <div className="bg-white/90 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-white/50">
            <div className="flex flex-col items-center space-y-4">
              <LoadingSpinner variant="ocean" size="lg" />
              <p className="text-sm text-gray-700 font-medium">{loadingText}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

interface ProgressBarProps {
  progress: number
  className?: string
  variant?: "default" | "ocean" | "gradient"
  showPercentage?: boolean
}

export function ProgressBar({ progress, className, variant = "default", showPercentage = false }: ProgressBarProps) {
  const clampedProgress = Math.min(Math.max(progress, 0), 100)

  const getVariantClasses = () => {
    switch (variant) {
      case "ocean":
        return {
          container: "bg-blue-100",
          bar: "bg-gradient-to-r from-teal-500 to-blue-500",
        }
      case "gradient":
        return {
          container: "bg-gray-200",
          bar: "bg-gradient-to-r from-teal-400 via-blue-500 to-purple-500",
        }
      default:
        return {
          container: "bg-gray-200",
          bar: "bg-teal-500",
        }
    }
  }

  const { container, bar } = getVariantClasses()

  return (
    <div className={cn("relative", className)}>
      <div className={cn("w-full h-2 rounded-full overflow-hidden", container)}>
        <div
          className={cn("h-full transition-all duration-500 ease-out rounded-full", bar)}
          style={{ width: `${clampedProgress}%` }}
        />
      </div>
      {showPercentage && (
        <div className="absolute -top-6 right-0 text-xs font-medium text-gray-600">{Math.round(clampedProgress)}%</div>
      )}
    </div>
  )
}

interface PulsingDotProps {
  className?: string
  color?: "teal" | "blue" | "green" | "red" | "yellow"
  size?: "sm" | "md" | "lg"
}

export function PulsingDot({ className, color = "teal", size = "md" }: PulsingDotProps) {
  const sizeClasses = {
    sm: "w-2 h-2",
    md: "w-3 h-3",
    lg: "w-4 h-4",
  }

  const colorClasses = {
    teal: "bg-teal-500",
    blue: "bg-blue-500",
    green: "bg-green-500",
    red: "bg-red-500",
    yellow: "bg-yellow-500",
  }

  return (
    <div className={cn("relative", className)}>
      <div className={cn("rounded-full animate-ping absolute", sizeClasses[size], colorClasses[color], "opacity-75")} />
      <div className={cn("rounded-full", sizeClasses[size], colorClasses[color])} />
    </div>
  )
}

interface TypewriterTextProps {
  text: string
  speed?: number
  className?: string
  onComplete?: () => void
}

export function TypewriterText({ text, speed = 50, className, onComplete }: TypewriterTextProps) {
  const [displayText, setDisplayText] = React.useState("")
  const [currentIndex, setCurrentIndex] = React.useState(0)

  React.useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + text[currentIndex])
        setCurrentIndex((prev) => prev + 1)
      }, speed)

      return () => clearTimeout(timeout)
    } else if (onComplete) {
      onComplete()
    }
  }, [currentIndex, text, speed, onComplete])

  return (
    <span className={className}>
      {displayText}
      <span className="animate-pulse">|</span>
    </span>
  )
}
