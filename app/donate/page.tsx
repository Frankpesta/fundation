import { Navigation } from "@/components/navigation"
import { DonationForm } from "@/components/donation-form"
import { DonationImpact } from "@/components/donation-impact"
import { PaymentInfo } from "@/components/payment-info"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Donate - Hope Haven Children's Home",
  description: "Make a difference in a child's life. Your donation provides shelter, education, healthcare, and hope.",
}

export default function DonatePage() {
  return (
    <div className="min-h-screen">
      <main>
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 via-hope/5 to-compassion/5">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              Transform a Child's <span className="text-primary">Future Today</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Your generous donation directly impacts children's lives through our comprehensive care programs. Every
              contribution, no matter the size, helps us provide hope, education, and opportunities.
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Donation Form */}
            <div>
              <DonationForm />
            </div>

            {/* Impact Information */}
            <div className="space-y-8">
              <DonationImpact />
              <PaymentInfo />
            </div>
          </div>
        </div>
      </main>
     
    </div>
  )
}
