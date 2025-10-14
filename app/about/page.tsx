import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, Users, Award, Target, Eye, Compass } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "About Us - Cainsfundation",
  description:
    "Learn about our mission, vision, and the dedicated team working to transform children's lives through love and care.",
}

const leadership = [
  {
    name: "Dr. Sarah Johnson",
    role: "Executive Director",
    bio: "With over 20 years in child welfare, Dr. Johnson founded Cainsfundationwith a vision of providing holistic care to children in need.",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Michael Chen",
    role: "Program Director",
    bio: "Former social worker with expertise in child development and educational programs. Oversees all our care initiatives.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Dr. Maria Rodriguez",
    role: "Medical Director",
    bio: "Pediatrician with 15 years of experience ensuring the health and wellness of all children in our care.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "James Thompson",
    role: "Operations Manager",
    bio: "Ensures smooth daily operations and manages our facilities, volunteers, and community partnerships.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
  },
]

const values = [
  {
    icon: Heart,
    title: "Love & Compassion",
    description: "Every child deserves to feel loved, valued, and cared for in a nurturing environment.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Users,
    title: "Community",
    description: "We believe in the power of community support and building lasting relationships.",
    color: "text-hope",
    bgColor: "bg-hope/10",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We strive for excellence in all our programs and services for the children.",
    color: "text-trust",
    bgColor: "bg-trust/10",
  },
  {
    icon: Target,
    title: "Integrity",
    description: "Transparency, honesty, and accountability guide all our actions and decisions.",
    color: "text-compassion",
    bgColor: "bg-compassion/10",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <main>
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-background via-background to-secondary/20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h1 className="text-4xl md:text-5xl font-bold text-balance">
                  Our Story of <span className="text-primary">Hope & Transformation</span>
                </h1>
                <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
                  Founded in 2010, Cainsfundation has been a beacon of hope for children who need it most.
                  Our journey began with a simple belief: every child deserves love, care, and the opportunity to
                  thrive.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg">
                    <Link href="/donate">
                      <Heart className="mr-2 h-5 w-5" />
                      Support Our Mission
                    </Link>
                  </Button>
                  {/* <Button asChild variant="outline" size="lg">
                    <Link href="/get-involved">Join Our Team</Link>
                  </Button> */}
                </div>
              </div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Cainsfundationstaff and children together"
                  className="w-full h-[500px] object-cover rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Mission, Vision, Values */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {/* Mission */}
              <Card className="text-center">
                <CardContent className="p-8">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-6">
                    <Target className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                  <p className="text-muted-foreground text-pretty">
                    To provide comprehensive care, education, and support to children in need, helping them build bright
                    futures through love, guidance, and opportunity.
                  </p>
                </CardContent>
              </Card>

              {/* Vision */}
              <Card className="text-center">
                <CardContent className="p-8">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-hope/10 text-hope mb-6">
                    <Eye className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                  <p className="text-muted-foreground text-pretty">
                    A world where every child has access to love, education, healthcare, and the opportunity to reach
                    their full potential regardless of their circumstances.
                  </p>
                </CardContent>
              </Card>

              {/* Approach */}
              <Card className="text-center">
                <CardContent className="p-8">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-compassion/10 text-compassion mb-6">
                    <Compass className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Our Approach</h3>
                  <p className="text-muted-foreground text-pretty">
                    Holistic care that addresses physical, emotional, educational, and social needs through
                    evidence-based programs and individualized support.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Values */}
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                These values guide everything we do and shape how we care for the children in our programs.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => {
                const Icon = value.icon
                return (
                  <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-lg ${value.bgColor} mb-4`}
                      >
                        <Icon className={`h-6 w-6 ${value.color}`} />
                      </div>
                      <h3 className="font-bold mb-2">{value.title}</h3>
                      <p className="text-sm text-muted-foreground text-pretty">{value.description}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Leadership Team */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Leadership Team</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Meet the dedicated professionals who lead our mission to transform children's lives.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {leadership.map((leader, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="mb-4">
                      <img
                        src={leader.image || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80"}
                        alt={leader.name}
                        className="w-24 h-24 rounded-full mx-auto object-cover mb-4"
                      />
                      <h3 className="font-bold text-lg">{leader.name}</h3>
                      <p className="text-primary font-medium">{leader.role}</p>
                    </div>
                    <p className="text-sm text-muted-foreground text-pretty">{leader.bio}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Founding Story</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Cainsfundation was founded in 2010 by Dr. Sarah Johnson, a child psychologist who
                    witnessed firsthand the challenges faced by vulnerable children in our community. After years of
                    working in various child welfare organizations, she realized the need for a comprehensive approach
                    to child care.
                  </p>
                  <p>
                    Starting with just 8 children in a modest facility, Cainsfundationhas grown to serve over 250 children
                    throughout its history. Our success is built on the foundation of treating each child as an
                    individual with unique needs, dreams, and potential.
                  </p>
                  <p>
                    Today, we operate multiple programs including residential care, education support, healthcare
                    services, and life skills training. Our 98% success rate in helping children transition to
                    independent living or loving families is a testament to our holistic approach.
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                <img
                  src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Original Cainsfundationbuilding in 2010"
                  className="w-full h-64 object-cover rounded-lg shadow-lg"
                />
                <img
                  src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Current Cainsfundationfacilities"
                  className="w-full h-64 object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-primary/5 via-hope/5 to-compassion/5">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Join Our Mission</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Whether through donations, volunteering, or spreading awareness, you can help us continue transforming
              children's lives.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/donate">
                  <Heart className="mr-2 h-5 w-5" />
                  Make a Donation
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/get-involved">
                  <Users className="mr-2 h-5 w-5" />
                  Volunteer With Us
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
