import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CardContent, CardHeader, CardTitle, GlassCard, GlassCardStrong } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { MapPin, Phone, Mail, Clock, MessageSquare, Heart, Send } from "lucide-react"

export const metadata = {
  title: "Contact Us - Cainsfundation",
  description:
    "Get in touch with Cainsfundation. Find our location, contact information, and send us a message.",
}

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    details: ["123 Hope Street", "Compassion City, CC 12345", "United States"],
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Phone,
    title: "Call Us",
    details: ["Main: (555) 123-4567", "Emergency: (555) 123-4568", "Fax: (555) 123-4569"],
    color: "text-hope",
    bgColor: "bg-hope/10",
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["info@hopehavenchildren.org", "donations@hopehavenchildren.org", "volunteer@hopehavenchildren.org"],
    color: "text-trust",
    bgColor: "bg-trust/10",
  },
  {
    icon: Clock,
    title: "Office Hours",
    details: ["Monday - Friday: 8:00 AM - 6:00 PM", "Saturday: 9:00 AM - 4:00 PM", "Sunday: Closed"],
    color: "text-compassion",
    bgColor: "bg-compassion/10",
  },
]

const departments = [
  {
    name: "General Inquiries",
    email: "info@hopehavenchildren.org",
    description: "Questions about our programs, services, or general information",
  },
  {
    name: "Donations & Fundraising",
    email: "donations@hopehavenchildren.org",
    description: "Support our mission through donations or fundraising partnerships",
  },
  {
    name: "Volunteer Opportunities",
    email: "volunteer@hopehavenchildren.org",
    description: "Join our team of dedicated volunteers making a difference",
  },
  {
    name: "Media & Press",
    email: "media@hopehavenchildren.org",
    description: "Press inquiries, interviews, and media partnerships",
  },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <main>
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary/10 via-hope/5 to-compassion/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80')] opacity-5 bg-cover bg-center"></div>
          <div className="container mx-auto px-4 text-center relative">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              Get in <span className="text-primary">Touch</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              We'd love to hear from you. Whether you have questions about our programs, want to volunteer, or need
              support, we're here to help.
            </p>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-background via-secondary/20 to-accent/30 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-hope/10 to-trust/5"></div>
          <div className="container mx-auto px-4 relative">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {contactInfo.map((info, index) => {
                const Icon = info.icon
                return (
                  <GlassCard key={index} className="text-center">
                    <CardContent className="p-6">
                      <div
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-lg ${info.bgColor} mb-4 shadow-lg`}
                      >
                        <Icon className={`h-6 w-6 ${info.color}`} />
                      </div>
                      <h3 className="font-bold mb-3">{info.title}</h3>
                      <div className="space-y-1">
                        {info.details.map((detail, detailIndex) => (
                          <p key={detailIndex} className="text-sm text-muted-foreground">
                            {detail}
                          </p>
                        ))}
                      </div>
                    </CardContent>
                  </GlassCard>
                )
              })}
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <GlassCardStrong>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MessageSquare className="h-5 w-5 text-primary" />
                    <span>Send Us a Message</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input id="firstName" placeholder="Your first name" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input id="lastName" placeholder="Your last name" required />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input id="email" type="email" placeholder="your.email@example.com" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" type="tel" placeholder="(555) 123-4567" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject *</Label>
                      <Input id="subject" placeholder="What is this regarding?" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        placeholder="Tell us how we can help you..."
                        className="min-h-[120px]"
                        required
                      />
                    </div>

                    <Button type="submit" className="w-full" size="lg">
                      <Send className="mr-2 h-4 w-4" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </GlassCardStrong>

              {/* Department Contacts */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-4">Department Contacts</h2>
                  <p className="text-muted-foreground mb-6">
                    For specific inquiries, you can reach out directly to the appropriate department.
                  </p>
                </div>

                <div className="space-y-4">
                  {departments.map((dept, index) => (
                    <GlassCard key={index}>
                      <CardContent className="p-4">
                        <h3 className="font-semibold mb-1">{dept.name}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{dept.description}</p>
                        <a href={`mailto:${dept.email}`} className="text-sm text-primary hover:underline font-medium">
                          {dept.email}
                        </a>
                      </CardContent>
                    </GlassCard>
                  ))}
                </div>

                {/* Emergency Contact */}
                <GlassCardStrong className="border-destructive/30 bg-destructive/10 backdrop-blur-xl">
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-destructive mb-2">Emergency Contact</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      For urgent matters involving child safety or welfare, please call our emergency line immediately.
                    </p>
                    <p className="text-lg font-bold text-destructive">(555) 123-4568</p>
                    <p className="text-xs text-muted-foreground mt-1">Available 24/7</p>
                  </CardContent>
                </GlassCardStrong>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-muted/50 via-secondary/30 to-accent/20 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-compassion/5 via-trust/10 to-warmth/5"></div>
          <div className="container mx-auto px-4 relative">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Find Us</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Visit our facilities to see our programs in action or attend one of our community events.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                {/* Placeholder for map - in a real implementation, you'd use Google Maps or similar */}
                <div className="w-full h-[400px] glass-card rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Interactive map would be embedded here</p>
                    <p className="text-sm text-muted-foreground mt-2">123 Hope Street, Compassion City, CC 12345</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <GlassCard>
                  <CardHeader>
                    <CardTitle>Directions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 text-sm text-muted-foreground">
                      <p>
                        <strong>By Car:</strong> Take Highway 101 to Exit 15. Turn right on Hope Street. We're located
                        on the left side, 0.5 miles from the highway.
                      </p>
                      <p>
                        <strong>By Public Transit:</strong> Take Bus Route 42 to the Hope Street stop. Walk 2 blocks
                        north to reach our facility.
                      </p>
                      <p>
                        <strong>Parking:</strong> Free parking is available in our visitor lot. Accessible parking
                        spaces are available near the main entrance.
                      </p>
                    </div>
                  </CardContent>
                </GlassCard>

                <GlassCard>
                  <CardHeader>
                    <CardTitle>Visitor Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p>• All visitors must check in at the main reception</p>
                      <p>• Photo ID required for all adult visitors</p>
                      <p>• Scheduled tours available Monday-Friday</p>
                      <p>• Facility is fully wheelchair accessible</p>
                      <p>• No appointment needed for donations drop-off</p>
                    </div>
                  </CardContent>
                </GlassCard>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-primary/5 via-hope/5 to-compassion/5">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Make a Difference?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Join our mission to transform children's lives. Every action, big or small, creates lasting impact.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <a href="/donate">
                  <Heart className="mr-2 h-5 w-5" />
                  Make a Donation
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="/get-involved">Volunteer With Us</a>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
