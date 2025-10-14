"use client"

import { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { Heart, Star, Crown, CheckCircle } from "lucide-react"
import { sendMembershipEmail, initEmailJS } from "@/lib/emailjs"
import { toast } from "sonner"
import { toastUtils, handleFormError, handleFormSuccess } from "@/lib/toast-utils"

const membershipSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  placeOfBirth: z.string().min(2, "Place of birth is required"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  nationality: z.string().min(2, "Nationality is required"),
  gender: z.enum(["male", "female", "others"]),
  membershipType: z.enum(["regular", "vip", "vvip"]),
  signature: z.string().min(2, "Signature is required"),
  date: z.string().min(1, "Date is required"),
  termsAccepted: z.boolean().refine((val) => val === true, {
    message: "You must accept the terms and conditions",
  }),
})

type MembershipFormData = z.infer<typeof membershipSchema>

const membershipTiers = [
  {
    id: "regular",
    name: "Regular",
    price: "$800",
    icon: Heart,
    color: "primary",
    benefits: [
      "Welcome kit",
      "Access to exclusive content", 
      "Early ticket access"
    ]
  },
  {
    id: "vip", 
    name: "VIP",
    price: "$2,550",
    icon: Star,
    color: "hope",
    benefits: [
      "All Regular benefits",
      "Signed photo",
      "Priority seating at concerts",
      "Meet & greet digital opportunity",
      "Backstage experience", 
      "Personalized video message"
    ]
  },
  {
    id: "vvip",
    name: "VVIP", 
    price: "$6,000",
    icon: Crown,
    color: "warmth",
    benefits: [
      "All VIP benefits",
      "Backstage pass",
      "Exclusive merchandise",
      "Meet & greet opportunity",
      "Surprise package"
    ]
  }
]

export function MembershipForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  // Initialize EmailJS on component mount
  useEffect(() => {
    initEmailJS()
  }, [])

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<MembershipFormData>({
    resolver: zodResolver(membershipSchema),
    defaultValues: {
      date: new Date().toISOString().split('T')[0],
    },
  })

  const selectedMembership = watch("membershipType")
  const selectedTier = membershipTiers.find(tier => tier.id === selectedMembership)

  const onSubmit = async (data: MembershipFormData) => {
    setIsSubmitting(true)
    
    // Show loading toast
    const loadingToast = toastUtils.loading.submitting("membership application")

    try {
      const result = await sendMembershipEmail(data)

      if (result.success) {
        // Dismiss loading toast
        toast.dismiss(loadingToast)
        
        // Show success notification with membership tier
        handleFormSuccess("membership", data)
        
        // Set submitted state
        setIsSubmitted(true)
        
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
      handleFormError(error, "membership")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <Card className="glass-card border-primary/30">
        <CardContent className="p-12 text-center">
          <div className="mx-auto w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-6">
            <CheckCircle className="h-10 w-10 text-primary" />
          </div>
          <h3 className="text-2xl font-bold mb-4">Welcome to Our Fan Community!</h3>
          <p className="text-muted-foreground mb-6">
            Thank you for joining! We'll be in touch soon with your membership details and next steps.
          </p>
          <Button 
            onClick={() => setIsSubmitted(false)}
            variant="outline"
            className="glass-subtle"
          >
            Submit Another Application
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-2xl text-primary">Personal Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name *</Label>
              <Input
                id="fullName"
                {...register("fullName")}
                placeholder="Enter your full name"
                className={errors.fullName ? "border-destructive" : ""}
              />
              {errors.fullName && (
                <p className="text-sm text-destructive">{errors.fullName.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="placeOfBirth">Place of Birth *</Label>
              <Input
                id="placeOfBirth"
                {...register("placeOfBirth")}
                placeholder="Enter your place of birth"
                className={errors.placeOfBirth ? "border-destructive" : ""}
              />
              {errors.placeOfBirth && (
                <p className="text-sm text-destructive">{errors.placeOfBirth.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="dateOfBirth">Date of Birth (DD/MM/YYYY) *</Label>
              <Input
                id="dateOfBirth"
                type="date"
                {...register("dateOfBirth")}
                className={errors.dateOfBirth ? "border-destructive" : ""}
              />
              {errors.dateOfBirth && (
                <p className="text-sm text-destructive">{errors.dateOfBirth.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="nationality">Nationality *</Label>
              <Input
                id="nationality"
                {...register("nationality")}
                placeholder="Enter your nationality"
                className={errors.nationality ? "border-destructive" : ""}
              />
              {errors.nationality && (
                <p className="text-sm text-destructive">{errors.nationality.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <Label>Gender *</Label>
            <RadioGroup
              value={watch("gender")}
              onValueChange={(value) => setValue("gender", value as "male" | "female" | "others")}
              className="flex space-x-6"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="male" id="male" />
                <Label htmlFor="male">Male</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="female" id="female" />
                <Label htmlFor="female">Female</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="others" id="others" />
                <Label htmlFor="others">Others</Label>
              </div>
            </RadioGroup>
            {errors.gender && (
              <p className="text-sm text-destructive">{errors.gender.message}</p>
            )}
          </div>
        </CardContent>
      </Card>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-2xl text-primary">Membership Type</CardTitle>
          <p className="text-muted-foreground">Please select your desired membership tier:</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <RadioGroup
            value={selectedMembership}
            onValueChange={(value) => setValue("membershipType", value as "regular" | "vip" | "vvip")}
            className="space-y-4"
          >
            {membershipTiers.map((tier) => {
              const Icon = tier.icon
              const isSelected = selectedMembership === tier.id
              
              return (
                <div key={tier.id} className="relative">
                  <label
                    htmlFor={tier.id}
                    className={`block cursor-pointer rounded-lg border-2 p-6 transition-all duration-200 ${
                      isSelected
                        ? `border-${tier.color} bg-${tier.color}/5`
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-start space-x-4">
                      <RadioGroupItem
                        value={tier.id}
                        id={tier.id}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <div className={`w-10 h-10 bg-${tier.color}/20 rounded-full flex items-center justify-center`}>
                            <Icon className={`h-5 w-5 text-${tier.color}`} />
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold">{tier.name}</h3>
                            <p className={`text-2xl font-bold text-${tier.color}`}>{tier.price}</p>
                          </div>
                        </div>
                        <ul className="space-y-1 text-sm text-muted-foreground">
                          {tier.benefits.map((benefit, index) => (
                            <li key={index} className="flex items-center space-x-2">
                              <div className={`w-1.5 h-1.5 bg-${tier.color} rounded-full`}></div>
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </label>
                </div>
              )
            })}
          </RadioGroup>
          {errors.membershipType && (
            <p className="text-sm text-destructive">{errors.membershipType.message}</p>
          )}
        </CardContent>
      </Card>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-2xl text-primary">Terms & Conditions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="glass-subtle p-4 rounded-lg">
            <p className="text-sm text-muted-foreground">
              Membership fees are non-refundable. By submitting this form, you agree to adhere to the 
              fan club's rules and regulations, which can be found on our website. Benefits are subject 
              to change. We reserve the right to modify membership terms with 30 days notice.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="signature">Signature *</Label>
              <Input
                id="signature"
                {...register("signature")}
                placeholder="Type your full name as signature"
                className={errors.signature ? "border-destructive" : ""}
              />
              {errors.signature && (
                <p className="text-sm text-destructive">{errors.signature.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="date">Date *</Label>
              <Input
                id="date"
                type="date"
                {...register("date")}
                className={errors.date ? "border-destructive" : ""}
              />
              {errors.date && (
                <p className="text-sm text-destructive">{errors.date.message}</p>
              )}
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <input
              type="checkbox"
              id="termsAccepted"
              {...register("termsAccepted")}
              className="mt-1"
            />
            <div className="space-y-1">
              <Label htmlFor="termsAccepted" className="text-sm">
                I accept the terms and conditions and agree to the membership rules *
              </Label>
              {errors.termsAccepted && (
                <p className="text-sm text-destructive">{errors.termsAccepted.message}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="text-center">
        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="bg-primary hover:bg-primary/90 text-lg px-12 py-6 shadow-lg"
        >
          {isSubmitting ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Processing...
            </>
          ) : (
            <>
              <Heart className="mr-2 h-5 w-5" />
              Join Our Fan Community
            </>
          )}
        </Button>
      </div>
    </form>
  )
}
