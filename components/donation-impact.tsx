import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart, Users, GraduationCap, Stethoscope, Home, Utensils } from "lucide-react"

const impactExamples = [
  {
    amount: 25,
    icon: Utensils,
    impact: "Provides nutritious meals for 1 child for 1 week",
    description: "Ensures proper nutrition for healthy growth and development",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    amount: 50,
    icon: GraduationCap,
    impact: "Covers school supplies for 2 children",
    description: "Books, notebooks, uniforms, and educational materials",
    color: "text-hope",
    bgColor: "bg-hope/10",
  },
  {
    amount: 100,
    icon: Stethoscope,
    impact: "Sponsors healthcare for 1 child for 1 month",
    description: "Regular checkups, medications, and emergency care",
    color: "text-trust",
    bgColor: "bg-trust/10",
  },
  {
    amount: 250,
    icon: Home,
    impact: "Provides shelter and care for 1 child for 1 month",
    description: "Safe housing, utilities, and 24/7 supervision",
    color: "text-compassion",
    bgColor: "bg-compassion/10",
  },
  {
    amount: 500,
    icon: Users,
    impact: "Funds life skills training for 5 children",
    description: "Vocational training and mentorship programs",
    color: "text-warmth",
    bgColor: "bg-warmth/10",
  },
]

export function DonationImpact() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Heart className="h-5 w-5 text-primary" />
          <span>Your Impact</span>
        </CardTitle>
        <p className="text-muted-foreground">See how your donation makes a real difference in children's lives.</p>
      </CardHeader>

      <CardContent className="space-y-4">
        {impactExamples.map((example, index) => {
          const Icon = example.icon
          return (
            <div
              key={index}
              className="flex items-start space-x-4 p-4 rounded-lg border hover:bg-muted/30 transition-colors"
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${example.bgColor} flex-shrink-0`}>
                <Icon className={`h-6 w-6 ${example.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <span className={`text-lg font-bold ${example.color}`}>${example.amount}</span>
                  <span className="text-sm text-muted-foreground">•</span>
                  <span className="font-medium text-sm">{example.impact}</span>
                </div>
                <p className="text-sm text-muted-foreground">{example.description}</p>
              </div>
            </div>
          )
        })}

        <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
          <h4 className="font-semibold text-primary mb-2">Monthly Donations</h4>
          <p className="text-sm text-muted-foreground">
            Monthly donations provide consistent support that helps us plan long-term programs and ensure continuous
            care for our children. Even $25/month makes a significant impact over time.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
