import { toast } from "sonner"

// Enhanced toast notification utilities
export const toastUtils = {
  // Success notifications
  success: {
    formSubmitted: (formType: string) => {
      toast.success(`${formType} submitted successfully!`, {
        description: "Thank you for your submission. We'll be in touch soon.",
        duration: 5000,
        action: {
          label: "View Status",
          onClick: () => console.log("View status clicked"),
        },
      })
    },
    
    donationReceived: (amount: number) => {
      toast.success("Donation Received!", {
        description: `Thank you for your generous donation of $${amount}. We'll contact you within 24 hours with payment details.`,
        duration: 6000,
      })
    },
    
    membershipApplied: (tier: string) => {
      toast.success("Membership Application Received!", {
        description: `Your ${tier} membership application has been submitted. We'll process it and get back to you soon.`,
        duration: 5000,
      })
    },
    
    contactMessageSent: () => {
      toast.success("Message Sent!", {
        description: "Thank you for reaching out. We'll respond to your message within 24 hours.",
        duration: 5000,
      })
    },
  },

  // Error notifications
  error: {
    formSubmissionFailed: (formType: string) => {
      toast.error(`${formType} submission failed`, {
        description: "Something went wrong. Please try again or contact us directly.",
        duration: 5000,
        action: {
          label: "Retry",
          onClick: () => window.location.reload(),
        },
      })
    },
    
    networkError: () => {
      toast.error("Network Error", {
        description: "Please check your internet connection and try again.",
        duration: 5000,
      })
    },
    
    validationError: (field: string) => {
      toast.error("Validation Error", {
        description: `Please check the ${field} field and try again.`,
        duration: 4000,
      })
    },
    
    emailServiceError: () => {
      toast.error("Email Service Unavailable", {
        description: "Our email service is temporarily unavailable. Please try again later or contact us directly.",
        duration: 5000,
      })
    },
  },

  // Warning notifications
  warning: {
    formIncomplete: () => {
      toast.warning("Form Incomplete", {
        description: "Please fill in all required fields before submitting.",
        duration: 4000,
      })
    },
    
    unsavedChanges: () => {
      toast.warning("Unsaved Changes", {
        description: "You have unsaved changes. Are you sure you want to leave?",
        duration: 4000,
      })
    },
  },

  // Info notifications
  info: {
    processing: (action: string) => {
      toast.info(`Processing ${action}...`, {
        description: "Please wait while we process your request.",
        duration: 3000,
      })
    },
    
    emailSent: () => {
      toast.info("Email Sent", {
        description: "A confirmation email has been sent to your inbox.",
        duration: 4000,
      })
    },
  },

  // Loading notifications
  loading: {
    submitting: (formType: string) => {
      return toast.loading(`Submitting ${formType}...`, {
        description: "Please wait while we process your request.",
      })
    },
    
    processing: (action: string) => {
      return toast.loading(`Processing ${action}...`, {
        description: "This may take a few moments.",
      })
    },
  },

  // Promise-based notifications
  promise: {
    formSubmission: async <T>(
      promise: Promise<T>,
      formType: string,
      successMessage?: string
    ) => {
      return toast.promise(promise, {
        loading: `Submitting ${formType}...`,
        success: successMessage || `${formType} submitted successfully!`,
        error: `Failed to submit ${formType}. Please try again.`,
      })
    },
  },

  // Custom notifications
  custom: {
    withAction: (title: string, description: string, action: { label: string; onClick: () => void }) => {
      return toast(title, {
        description,
        action,
        duration: 5000,
      })
    },
    
    persistent: (title: string, description: string) => {
      return toast(title, {
        description,
        duration: Infinity,
        action: {
          label: "Dismiss",
          onClick: () => toast.dismiss(),
        },
      })
    },
  },
}

// Form-specific error handling
export const handleFormError = (error: any, formType: string) => {
  console.error(`${formType} form error:`, error)
  
  if (error?.message?.includes('network')) {
    toastUtils.error.networkError()
  } else if (error?.message?.includes('validation')) {
    toastUtils.error.validationError('required fields')
  } else if (error?.message?.includes('email')) {
    toastUtils.error.emailServiceError()
  } else {
    toastUtils.error.formSubmissionFailed(formType)
  }
}

// Form-specific success handling
export const handleFormSuccess = (formType: string, data?: any) => {
  switch (formType.toLowerCase()) {
    case 'donation':
      toastUtils.success.donationReceived(data?.amount || 0)
      break
    case 'membership':
      toastUtils.success.membershipApplied(data?.membershipType || 'membership')
      break
    case 'contact':
      toastUtils.success.contactMessageSent()
      break
    default:
      toastUtils.success.formSubmitted(formType)
  }
}