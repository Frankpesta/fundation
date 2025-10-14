"use client"

import { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { CardContent, CardHeader, CardTitle, GlassCardStrong } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { MessageSquare, Send, Loader2 } from "lucide-react"
import { sendContactEmail, initEmailJS2 } from "@/lib/emailjs"
import { toast } from "sonner"
import { toastUtils, handleFormError, handleFormSuccess } from "@/lib/toast-utils"

const contactSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

type ContactFormData = z.infer<typeof contactSchema>

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Initialize EmailJS on component mount
  useEffect(() => {
    initEmailJS2()
  }, [])

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    
    // Show loading toast
    const loadingToast = toastUtils.loading.submitting("contact form")

    try {
      const result = await sendContactEmail(data)

      if (result.success) {
        // Dismiss loading toast
        toast.dismiss(loadingToast)
        
        // Show success notification
        handleFormSuccess("contact", data)
        
        // Reset form
        reset()
        
        // Show additional info toast
        setTimeout(() => {
          toastUtils.info.emailSent()
        }, 2000)
      } else {
        throw new Error("Failed to send email")
      }
    } catch (error) {
      // Dismiss loading toast
      toast.dismiss(loadingToast)
      
      // Handle error with enhanced feedback
      handleFormError(error, "contact")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <GlassCardStrong>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <MessageSquare className="h-5 w-5 text-primary" />
          <span>Send Us a Message</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name *</Label>
              <Input
                id="firstName"
                {...register("firstName")}
                placeholder="Your first name"
                className="glass-subtle focus:glass-card transition-all duration-300"
              />
              {errors.firstName && (
                <p className="text-sm text-destructive">{errors.firstName.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name *</Label>
              <Input
                id="lastName"
                {...register("lastName")}
                placeholder="Your last name"
                className="glass-subtle focus:glass-card transition-all duration-300"
              />
              {errors.lastName && (
                <p className="text-sm text-destructive">{errors.lastName.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              {...register("email")}
              type="email"
              placeholder="your.email@example.com"
              className="glass-subtle focus:glass-card transition-all duration-300"
            />
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              {...register("phone")}
              type="tel"
              placeholder="(555) 123-4567"
              className="glass-subtle focus:glass-card transition-all duration-300"
            />
            {errors.phone && (
              <p className="text-sm text-destructive">{errors.phone.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="subject">Subject *</Label>
            <Input
              id="subject"
              {...register("subject")}
              placeholder="What is this regarding?"
              className="glass-subtle focus:glass-card transition-all duration-300"
            />
            {errors.subject && (
              <p className="text-sm text-destructive">{errors.subject.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Message *</Label>
            <Textarea
              id="message"
              {...register("message")}
              placeholder="Tell us how we can help you..."
              className="min-h-[120px] resize-none glass-subtle focus:glass-card transition-all duration-300"
            />
            {errors.message && (
              <p className="text-sm text-destructive">{errors.message.message}</p>
            )}
          </div>

          <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Sending Message...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Send Message
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </GlassCardStrong>
  )
}

