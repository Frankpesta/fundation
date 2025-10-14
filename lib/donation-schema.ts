import { z } from "zod"

export const donationSchema = z.object({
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

export type DonationFormData = z.infer<typeof donationSchema>

// Impact examples for donation amounts
export const donationImpactExamples = [
  {
    amount: 25,
    impact: "Provides meals for 1 child for 1 week",
    description: "Nutritious breakfast, lunch, and dinner",
  },
  {
    amount: 50,
    impact: "Covers school supplies for 2 children",
    description: "Books, notebooks, uniforms, and materials",
  },
  {
    amount: 100,
    impact: "Healthcare for 1 child for 1 month",
    description: "Medical checkups, medications, and care",
  },
  {
    amount: 250,
    impact: "Shelter and care for 1 child for 1 month",
    description: "Housing, utilities, and supervision",
  },
  {
    amount: 500,
    impact: "Life skills training for 5 children",
    description: "Vocational training and mentorship",
  },
]
