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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { toast } from "sonner"
import { Heart, DollarSign, Loader2, Calendar, CreditCard, Building, Smartphone, Shield, Coins } from "lucide-react"
import { sendDonationEmail, initEmailJS } from "@/lib/emailjs"
import { toastUtils, handleFormError, handleFormSuccess } from "@/lib/toast-utils"

const donationSchema = z.object({
  donationType: z.enum(["one-time", "monthly"], {
    message: "Please select a donation type",
  }),
  fullName: z.string().min(2, "Name must be at least 2 characters").max(100, "Name is too long"),
  amount: z.number().min(100, "Minimum donation amount is $100").max(10000, "Amount cannot exceed $10,000"),
  phoneNumber: z.string().min(10, "Please enter a valid phone number").max(20, "Phone number is too long"),
  email: z.string().email("Please enter a valid email address"),
  paymentMethod: z.enum(["credit-card", "bank-transfer", "mobile-money", "paypal", "cashapp", "btc", "usdt", "eth", "bnb"], {
    message: "Please select a payment method",
  }),
  message: z.string().max(500, "Message is too long").optional(),
})

type DonationFormData = z.infer<typeof donationSchema>

const presetAmounts = [100, 250, 500, 1000, 2500]

const paymentMethods = [
  { value: "credit-card", label: "Credit/Debit Card", icon: CreditCard },
  { value: "bank-transfer", label: "Bank Transfer", icon: Building },
  { value: "mobile-money", label: "Mobile Money", icon: Smartphone },
  { value: "paypal", label: "PayPal", icon: Shield },
  { value: "cashapp", label: "CashApp", icon: DollarSign },
  { value: "btc", label: "Bitcoin (BTC)", icon: Coins },
  { value: "usdt", label: "USDT", icon: Coins },
  { value: "eth", label: "Ethereum (ETH)", icon: Coins },
  { value: "bnb", label: "BNB", icon: Coins },
]

export function DonationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null)
  const [customAmount, setCustomAmount] = useState("")

  // Initialize EmailJS on component mount
  useEffect(() => {
    initEmailJS()
  }, [])

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<DonationFormData>({
    resolver: zodResolver(donationSchema),
    defaultValues: {
      donationType: "one-time",
    },
  })

  const watchedAmount = watch("amount")
  const watchedDonationType = watch("donationType")

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount)
    setCustomAmount("")
    setValue("amount", amount)
  }

  const handleCustomAmountChange = (value: string) => {
    setCustomAmount(value)
    setSelectedAmount(null)
    const numValue = Number.parseFloat(value)
    if (!isNaN(numValue)) {
      setValue("amount", numValue)
    }
  }

  const onSubmit = async (data: DonationFormData) => {
    setIsSubmitting(true)
    
    // Show loading toast
    const loadingToast = toastUtils.loading.submitting("donation")

    try {
      const result = await sendDonationEmail(data)

      if (result.success) {
        // Dismiss loading toast
        toast.dismiss(loadingToast)
        
        // Show success notification with amount
        handleFormSuccess("donation", data)
        
        // Reset form
        reset()
        setSelectedAmount(null)
        setCustomAmount("")
        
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
      handleFormError(error, "donation")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <GlassCardStrong className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 text-2xl">
          <Heart className="h-6 w-6 text-primary" />
          <span>Make a Donation</span>
        </CardTitle>
        <p className="text-muted-foreground">
          Your contribution helps us provide shelter, education, healthcare, and hope to children in need.
        </p>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Donation Type */}
          <div className="space-y-3">
            <Label className="text-base font-medium">Donation Type</Label>
            <RadioGroup
              value={watchedDonationType}
              onValueChange={(value) => setValue("donationType", value as "one-time" | "monthly")}
              className="grid grid-cols-2 gap-4"
            >
              <div className="flex items-center space-x-2 glass-subtle rounded-lg p-4 hover:glass-card transition-all duration-300">
                <RadioGroupItem value="one-time" id="one-time" />
                <Label htmlFor="one-time" className="flex items-center space-x-2 cursor-pointer flex-1">
                  <CreditCard className="h-4 w-4 text-primary" />
                  <span>One-time Donation</span>
                </Label>
              </div>
              <div className="flex items-center space-x-2 glass-subtle rounded-lg p-4 hover:glass-card transition-all duration-300">
                <RadioGroupItem value="monthly" id="monthly" />
                <Label htmlFor="monthly" className="flex items-center space-x-2 cursor-pointer flex-1">
                  <Calendar className="h-4 w-4 text-hope" />
                  <span>Monthly Donation</span>
                </Label>
              </div>
            </RadioGroup>
            {errors.donationType && <p className="text-sm text-destructive">{errors.donationType.message}</p>}
          </div>

          {/* Donation Amount */}
          <div className="space-y-3">
            <Label className="text-base font-medium">Donation Amount (USD)</Label>

            {/* Preset Amounts */}
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {presetAmounts.map((amount) => (
                <Button
                  key={amount}
                  type="button"
                  variant={selectedAmount === amount ? "default" : "outline"}
                  className={`h-12 ${selectedAmount !== amount ? "glass-subtle hover:glass-card" : ""} transition-all duration-300`}
                  onClick={() => handleAmountSelect(amount)}
                >
                  ${amount}
                </Button>
              ))}
            </div>

            {/* Custom Amount */}
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="number"
                placeholder="Enter custom amount (min $100)"
                value={customAmount}
                onChange={(e) => handleCustomAmountChange(e.target.value)}
                className="pl-10 glass-subtle focus:glass-card transition-all duration-300"
                min="100"
                max="10000"
              />
            </div>
            {errors.amount && <p className="text-sm text-destructive">{errors.amount.message}</p>}
          </div>

          {/* Full Name */}
          <div className="space-y-2">
            <Label htmlFor="fullName" className="text-base font-medium">
              Full Name *
            </Label>
            <Input
              id="fullName"
              {...register("fullName")}
              placeholder="Enter your full name"
              className="h-12 glass-subtle focus:glass-card transition-all duration-300"
            />
            {errors.fullName && <p className="text-sm text-destructive">{errors.fullName.message}</p>}
          </div>

          {/* Phone Number */}
          <div className="space-y-2">
            <Label htmlFor="phoneNumber" className="text-base font-medium">
              Phone Number *
            </Label>
            <Input
              id="phoneNumber"
              {...register("phoneNumber")}
              placeholder="Enter your phone number"
              className="h-12 glass-subtle focus:glass-card transition-all duration-300"
              type="tel"
            />
            {errors.phoneNumber && <p className="text-sm text-destructive">{errors.phoneNumber.message}</p>}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-base font-medium">
              Email Address *
            </Label>
            <Input
              id="email"
              {...register("email")}
              placeholder="Enter your email address"
              className="h-12 glass-subtle focus:glass-card transition-all duration-300"
              type="email"
            />
            {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
          </div>

          {/* Payment Method */}
          <div className="space-y-3">
            <Label className="text-base font-medium">Payment Method *</Label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {paymentMethods.map((method) => {
                const Icon = method.icon
                return (
                  <div key={method.value} className="relative">
                    <input
                      type="radio"
                      id={method.value}
                      value={method.value}
                      {...register("paymentMethod")}
                      className="sr-only"
                    />
                    <label
                      htmlFor={method.value}
                      className={`flex items-center space-x-2 p-3 border rounded-lg cursor-pointer transition-all duration-300 ${
                        watch("paymentMethod") === method.value
                          ? "border-primary bg-primary/5"
                          : "border-border glass-subtle hover:glass-card"
                      }`}
                    >
                      <Icon className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">{method.label}</span>
                    </label>
                  </div>
                )
              })}
            </div>
            {errors.paymentMethod && <p className="text-sm text-destructive">{errors.paymentMethod.message}</p>}
          </div>

          {/* Message */}
          <div className="space-y-2">
            <Label htmlFor="message" className="text-base font-medium">
              Message (Optional)
            </Label>
            <Textarea
              id="message"
              {...register("message")}
              placeholder="Share why you're donating or any special message..."
              className="min-h-[100px] resize-none glass-subtle focus:glass-card transition-all duration-300"
              maxLength={500}
            />
            {errors.message && <p className="text-sm text-destructive">{errors.message.message}</p>}
          </div>

          {/* Submit Button */}
          <Button type="submit" className="w-full h-12 text-lg shadow-lg" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Processing Donation...
              </>
            ) : (
              <>
                <Heart className="mr-2 h-5 w-5" />
                Donate ${watchedAmount || 0}
                {watchedDonationType === "monthly" && "/month"}
              </>
            )}
          </Button>

          <p className="text-sm text-muted-foreground text-center">
            After submitting this form, our team will contact you within 24 hours with secure payment instructions.
          </p>
        </form>
      </CardContent>
    </GlassCardStrong>
  )
}
