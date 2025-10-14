"use client"

import { CheckCircle, XCircle, AlertCircle, Info, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface FormStatusProps {
  status: 'idle' | 'loading' | 'success' | 'error' | 'warning'
  message: string
  description?: string
  className?: string
}

export function FormStatus({ status, message, description, className }: FormStatusProps) {
  const statusConfig = {
    idle: {
      icon: Info,
      color: "text-muted-foreground",
      bgColor: "bg-muted/30",
      borderColor: "border-muted"
    },
    loading: {
      icon: Loader2,
      color: "text-primary",
      bgColor: "bg-primary/10",
      borderColor: "border-primary/30"
    },
    success: {
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200"
    },
    error: {
      icon: XCircle,
      color: "text-red-600",
      bgColor: "bg-red-50",
      borderColor: "border-red-200"
    },
    warning: {
      icon: AlertCircle,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200"
    }
  }

  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <div className={cn(
      "flex items-start space-x-3 p-4 rounded-lg border transition-all duration-300",
      config.bgColor,
      config.borderColor,
      className
    )}>
      <Icon className={cn(
        "h-5 w-5 mt-0.5 flex-shrink-0",
        config.color,
        status === 'loading' && "animate-spin"
      )} />
      <div className="flex-1 min-w-0">
        <p className={cn(
          "text-sm font-medium",
          config.color
        )}>
          {message}
        </p>
        {description && (
          <p className="text-sm text-muted-foreground mt-1">
            {description}
          </p>
        )}
      </div>
    </div>
  )
}

// Form status messages
export const formStatusMessages = {
  contact: {
    idle: {
      message: "Ready to send your message",
      description: "Fill out the form below and we'll get back to you soon."
    },
    loading: {
      message: "Sending your message...",
      description: "Please wait while we process your request."
    },
    success: {
      message: "Message sent successfully!",
      description: "Thank you for reaching out. We'll respond within 24 hours."
    },
    error: {
      message: "Failed to send message",
      description: "Something went wrong. Please try again or contact us directly."
    }
  },
  donation: {
    idle: {
      message: "Ready to process your donation",
      description: "Select your donation amount and payment method below."
    },
    loading: {
      message: "Processing your donation...",
      description: "Please wait while we process your generous contribution."
    },
    success: {
      message: "Donation received!",
      description: "Thank you for your generosity. We'll contact you with payment details."
    },
    error: {
      message: "Donation processing failed",
      description: "Something went wrong. Please try again or contact us directly."
    }
  },
  membership: {
    idle: {
      message: "Ready to join our community",
      description: "Fill out the membership form below to get started."
    },
    loading: {
      message: "Processing your application...",
      description: "Please wait while we process your membership request."
    },
    success: {
      message: "Application submitted!",
      description: "Thank you for joining! We'll process your application and get back to you."
    },
    error: {
      message: "Application failed",
      description: "Something went wrong. Please try again or contact us directly."
    }
  }
}
