"use client"

import { useState, useEffect } from "react"
import { CheckCircle, Circle, Loader2 } from "lucide-react"

interface FormProgressProps {
  steps: string[]
  currentStep: number
  isSubmitting?: boolean
  isCompleted?: boolean
}

export function FormProgress({ steps, currentStep, isSubmitting = false, isCompleted = false }: FormProgressProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (isCompleted) {
      setProgress(100)
    } else {
      setProgress((currentStep / steps.length) * 100)
    }
  }, [currentStep, steps.length, isCompleted])

  return (
    <div className="w-full space-y-4">
      {/* Progress Bar */}
      <div className="w-full bg-muted/30 rounded-full h-2">
        <div 
          className="bg-primary h-2 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Steps */}
      <div className="flex justify-between">
        {steps.map((step, index) => {
          const stepNumber = index + 1
          const isActive = stepNumber === currentStep
          const isStepCompleted = stepNumber < currentStep || (isCompleted && stepNumber <= steps.length)
          const isPending = stepNumber > currentStep

          return (
            <div key={step} className="flex flex-col items-center space-y-2">
              <div className={`
                w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300
                ${isStepCompleted 
                  ? 'bg-primary text-primary-foreground' 
                  : isActive 
                    ? 'bg-primary/20 text-primary border-2 border-primary' 
                    : 'bg-muted text-muted-foreground'
                }
              `}>
                {isSubmitting && isActive ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : isStepCompleted ? (
                  <CheckCircle className="h-4 w-4" />
                ) : (
                  <Circle className="h-4 w-4" />
                )}
              </div>
              <span className={`
                text-xs text-center max-w-20 transition-colors duration-300
                ${isActive || isStepCompleted ? 'text-foreground font-medium' : 'text-muted-foreground'}
              `}>
                {step}
              </span>
            </div>
          )
        })}
      </div>

      {/* Progress Text */}
      <div className="text-center">
        <p className="text-sm text-muted-foreground">
          {isCompleted 
            ? "Form completed successfully!" 
            : isSubmitting 
              ? "Processing your request..." 
              : `Step ${currentStep} of ${steps.length}`
          }
        </p>
      </div>
    </div>
  )
}

// Predefined step configurations for different forms
export const formSteps = {
  contact: ["Personal Info", "Message", "Review", "Submit"],
  donation: ["Amount", "Details", "Payment", "Confirm"],
  membership: ["Personal Info", "Membership Type", "Terms", "Submit"]
}
