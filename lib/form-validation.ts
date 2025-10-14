import { toast } from "sonner"
import { toastUtils, handleFormError, handleFormSuccess } from "./toast-utils"

// Form validation utilities
export const formValidation = {
  // Check if form has required fields filled
  checkRequiredFields: (data: Record<string, any>, requiredFields: string[]) => {
    const missingFields = requiredFields.filter(field => {
      const value = data[field]
      return !value || (typeof value === 'string' && value.trim() === '')
    })
    
    if (missingFields.length > 0) {
      toastUtils.warning.formIncomplete()
      return false
    }
    
    return true
  },

  // Validate email format
  validateEmail: (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  },

  // Validate phone number format
  validatePhone: (phone: string) => {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/
    return phoneRegex.test(phone.replace(/\s/g, ''))
  },

  // Validate donation amount
  validateDonationAmount: (amount: number) => {
    if (amount < 100) {
      toastUtils.error.validationError("donation amount (minimum $100)")
      return false
    }
    if (amount > 10000) {
      toastUtils.error.validationError("donation amount (maximum $10,000)")
      return false
    }
    return true
  },

  // Show field-specific validation errors
  showFieldError: (fieldName: string, message: string) => {
    toastUtils.error.validationError(fieldName)
  },

  // Validate form before submission
  validateForm: (data: Record<string, any>, rules: Record<string, any>) => {
    const errors: Record<string, string> = {}
    
    Object.keys(rules).forEach(field => {
      const value = data[field]
      const rule = rules[field]
      
      // Required field validation
      if (rule.required && (!value || (typeof value === 'string' && value.trim() === ''))) {
        errors[field] = `${field} is required`
      }
      
      // Email validation
      if (rule.type === 'email' && value && !formValidation.validateEmail(value)) {
        errors[field] = 'Please enter a valid email address'
      }
      
      // Phone validation
      if (rule.type === 'phone' && value && !formValidation.validatePhone(value)) {
        errors[field] = 'Please enter a valid phone number'
      }
      
      // Min length validation
      if (rule.minLength && value && value.length < rule.minLength) {
        errors[field] = `${field} must be at least ${rule.minLength} characters`
      }
      
      // Max length validation
      if (rule.maxLength && value && value.length > rule.maxLength) {
        errors[field] = `${field} must be no more than ${rule.maxLength} characters`
      }
      
      // Number range validation
      if (rule.type === 'number' && value !== undefined) {
        const num = Number(value)
        if (rule.min && num < rule.min) {
          errors[field] = `${field} must be at least ${rule.min}`
        }
        if (rule.max && num > rule.max) {
          errors[field] = `${field} must be no more than ${rule.max}`
        }
      }
    })
    
    return {
      isValid: Object.keys(errors).length === 0,
      errors
    }
  }
}

// Form submission utilities
export const formSubmission = {
  // Handle form submission with loading states
  submit: async <T>(
    submitFn: () => Promise<T>,
    formType: string,
    onSuccess?: (data: T) => void,
    onError?: (error: any) => void
  ) => {
    const loadingToast = toastUtils.loading.submitting(formType)
    
    try {
      const result = await submitFn()
      
      // Dismiss loading toast
      toast.dismiss(loadingToast)
      
      // Show success notification
      handleFormSuccess(formType, result)
      
      // Call success callback
      if (onSuccess) {
        onSuccess(result)
      }
      
      return result
    } catch (error) {
      // Dismiss loading toast
      toast.dismiss(loadingToast)
      
      // Handle error
      handleFormError(error, formType)
      
      // Call error callback
      if (onError) {
        onError(error)
      }
      
      throw error
    }
  }
}

// Re-export for convenience
export { handleFormError, handleFormSuccess } from "./toast-utils"
