import { Button } from "@/components/ui/button"
import { Heart, Users, DollarSign } from "lucide-react"
import Link from "next/link"

export function CallToAction() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-r from-primary/5 via-hope/5 to-compassion/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Ready to Make a <span className="text-primary">Difference?</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Every contribution, no matter the size, helps us provide hope, care, and opportunities to children in need.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Donate */}
          <div className="text-center">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
              <Heart className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">Donate</h3>
            <p className="text-muted-foreground mb-4">
              Your financial support directly impacts children's lives through our programs.
            </p>
            <div className="text-sm text-muted-foreground mb-4">
              <div>$25 = Meals for 1 child for 1 week</div>
              <div>$50 = School supplies for 2 children</div>
              <div>$100 = Healthcare for 1 child for 1 month</div>
            </div>
            <Button asChild className="w-full">
              <Link href="/donate">
                <DollarSign className="mr-2 h-4 w-4" />
                Donate Now
              </Link>
            </Button>
          </div>

          {/* Volunteer */}
          <div className="text-center">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-hope/10 text-hope mb-4">
              <Users className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">Volunteer</h3>
            <p className="text-muted-foreground mb-4">
              Share your time, skills, and passion to mentor and support our children.
            </p>
            <div className="text-sm text-muted-foreground mb-4">
              <div>• Tutoring & Education Support</div>
              <div>• Arts & Recreation Activities</div>
              <div>• Mentorship Programs</div>
            </div>
            <Button asChild variant="outline" className="w-full bg-transparent">
              <Link href="/get-involved">Learn More</Link>
            </Button>
          </div>

          {/* Spread the Word */}
          <div className="text-center">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-compassion/10 text-compassion mb-4">
              <Heart className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">Spread the Word</h3>
            <p className="text-muted-foreground mb-4">
              Help us reach more people who can make a difference in children's lives.
            </p>
            <div className="text-sm text-muted-foreground mb-4">
              <div>• Share our mission on social media</div>
              <div>• Tell friends and family</div>
              <div>• Organize fundraising events</div>
            </div>
            <Button asChild variant="outline" className="w-full bg-transparent">
              <Link href="/contact">Get Started</Link>
            </Button>
          </div>
        </div>

        <div className="text-center">
          <p className="text-lg text-muted-foreground mb-6">
            "The best way to find yourself is to lose yourself in the service of others." - Mahatma Gandhi
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <Link href="/donate">
              <Heart className="mr-2 h-5 w-5" />
              Start Making a Difference Today
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
