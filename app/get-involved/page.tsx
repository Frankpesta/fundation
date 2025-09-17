import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Heart, Clock, Calendar, HandHeart, GraduationCap, Palette, Home, Building } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Get Involved - Hope Haven Children's Home",
  description:
    "Join our mission to transform children's lives. Discover volunteer opportunities, internships, and ways to make a difference.",
}

const volunteerOpportunities = [
  {
    icon: GraduationCap,
    title: "Educational Support",
    commitment: "2-4 hours/week",
    description: "Help children with homework, reading, and educational activities",
    requirements: ["High school diploma", "Background check", "2-hour orientation"],
    color: "text-primary",
    bgColor: "bg-primary/10",
    spots: "5 positions available",
  },
  {
    icon: Palette,
    title: "Arts & Crafts Instructor",
    commitment: "3-5 hours/week",
    description: "Lead creative workshops and art projects for children of all ages",
    requirements: ["Arts/crafts experience", "Background check", "Training provided"],
    color: "text-hope",
    bgColor: "bg-hope/10",
    spots: "3 positions available",
  },
  {
    icon: Users,
    title: "Mentorship Program",
    commitment: "4-6 hours/week",
    description: "Provide one-on-one guidance and support to teenagers",
    requirements: ["21+ years old", "Mentorship training", "6-month commitment"],
    color: "text-trust",
    bgColor: "bg-trust/10",
    spots: "8 positions available",
  },
  {
    icon: Home,
    title: "Weekend Activities",
    commitment: "4-8 hours/weekend",
    description: "Organize and supervise recreational activities and outings",
    requirements: ["First aid certification", "Transportation", "Flexible schedule"],
    color: "text-compassion",
    bgColor: "bg-compassion/10",
    spots: "6 positions available",
  },
  {
    icon: Building,
    title: "Facility Maintenance",
    commitment: "Flexible",
    description: "Help maintain our facilities and grounds",
    requirements: ["Basic maintenance skills", "Physical ability", "Tools provided"],
    color: "text-warmth",
    bgColor: "bg-warmth/10",
    spots: "4 positions available",
  },
  {
    icon: HandHeart,
    title: "Special Events",
    commitment: "As needed",
    description: "Assist with fundraising events, holiday celebrations, and community outreach",
    requirements: ["Event experience helpful", "Flexible availability", "Team player"],
    color: "text-primary",
    bgColor: "bg-primary/10",
    spots: "15 positions available",
  },
]

const internshipPrograms = [
  {
    title: "Social Work Internship",
    duration: "Semester-based",
    description: "Hands-on experience in child welfare and family services",
    requirements: ["Social Work major", "Junior/Senior level", "Academic credit"],
    benefits: ["Professional supervision", "Case study experience", "Reference letters"],
  },
  {
    title: "Psychology Practicum",
    duration: "3-6 months",
    description: "Clinical experience in child psychology and behavioral support",
    requirements: ["Psychology major", "Graduate level", "Faculty approval"],
    benefits: ["Clinical hours", "Research opportunities", "Professional networking"],
  },
  {
    title: "Education Internship",
    duration: "Semester-based",
    description: "Teaching and curriculum development experience",
    requirements: ["Education major", "Teaching certification track", "GPA 3.0+"],
    benefits: ["Classroom experience", "Curriculum development", "Mentorship"],
  },
  {
    title: "Nonprofit Management",
    duration: "3-4 months",
    description: "Learn nonprofit operations, fundraising, and program management",
    requirements: ["Business/Nonprofit major", "Junior+ level", "Leadership interest"],
    benefits: ["Management experience", "Fundraising skills", "Board meeting attendance"],
  },
]

const corporatePartnerships = [
  {
    type: "Employee Volunteer Programs",
    description: "Organize team volunteer days for your employees",
    benefits: ["Team building", "Community impact", "Corporate social responsibility"],
    commitment: "Flexible scheduling",
  },
  {
    type: "Skills-Based Volunteering",
    description: "Share professional expertise in marketing, IT, finance, or legal services",
    benefits: ["Professional development", "Meaningful impact", "Tax benefits"],
    commitment: "Project-based",
  },
  {
    type: "Fundraising Partnerships",
    description: "Partner with us for charity drives, matching gifts, or sponsored events",
    benefits: ["Brand visibility", "Employee engagement", "Community recognition"],
    commitment: "Customizable",
  },
  {
    type: "In-Kind Donations",
    description: "Donate products, services, or equipment to support our programs",
    benefits: ["Tax deductions", "Inventory management", "Direct impact"],
    commitment: "One-time or ongoing",
  },
]

export default function GetInvolvedPage() {
  return (
    <div className="min-h-screen">
      <main>
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-background via-background to-secondary/20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              Get <span className="text-primary">Involved</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Join our community of dedicated volunteers, interns, and partners who are making a real difference in
              children's lives. Every contribution, big or small, creates lasting impact.
            </p>
          </div>
        </section>

        {/* Volunteer Opportunities */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Volunteer Opportunities</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Find the perfect way to contribute your time and skills to support children in need.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {volunteerOpportunities.map((opportunity, index) => {
                const Icon = opportunity.icon
                return (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center space-x-3 mb-2">
                        <div
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${opportunity.bgColor}`}
                        >
                          <Icon className={`h-5 w-5 ${opportunity.color}`} />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg">{opportunity.title}</CardTitle>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge variant="secondary" className="text-xs">
                              <Clock className="mr-1 h-3 w-3" />
                              {opportunity.commitment}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4 text-sm">{opportunity.description}</p>

                      <div className="space-y-3">
                        <div>
                          <p className="font-medium text-sm mb-2">Requirements:</p>
                          <ul className="space-y-1">
                            {opportunity.requirements.map((req, reqIndex) => (
                              <li key={reqIndex} className="text-xs text-muted-foreground">
                                • {req}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex items-center justify-between">
                          <Badge variant="outline" className="text-xs text-green-600">
                            {opportunity.spots}
                          </Badge>
                        </div>

                        <Button className="w-full" size="sm">
                          Apply Now
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            <div className="text-center mt-12">
              <p className="text-muted-foreground mb-4">
                Don't see the right fit? We're always looking for passionate volunteers with unique skills.
              </p>
              <Button asChild variant="outline">
                <Link href="/contact">Contact Us About Custom Opportunities</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Internship Programs */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Internship Programs</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Gain valuable professional experience while making a meaningful impact in child welfare.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {internshipPrograms.map((program, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>{program.title}</CardTitle>
                      <Badge variant="secondary">
                        <Calendar className="mr-1 h-3 w-3" />
                        {program.duration}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{program.description}</p>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <p className="font-medium text-sm mb-2">Requirements:</p>
                        <ul className="space-y-1">
                          {program.requirements.map((req, reqIndex) => (
                            <li key={reqIndex} className="text-xs text-muted-foreground">
                              • {req}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="font-medium text-sm mb-2">Benefits:</p>
                        <ul className="space-y-1">
                          {program.benefits.map((benefit, benefitIndex) => (
                            <li key={benefitIndex} className="text-xs text-muted-foreground">
                              • {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <Button className="w-full mt-4 bg-transparent" variant="outline">
                      Learn More & Apply
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Corporate Partnerships */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Corporate Partnerships</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Partner with us to create meaningful corporate social responsibility programs that benefit your team and
                our children.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {corporatePartnerships.map((partnership, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Building className="h-5 w-5 text-primary" />
                      <span>{partnership.type}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{partnership.description}</p>

                    <div className="space-y-3">
                      <div>
                        <p className="font-medium text-sm mb-2">Benefits for Your Organization:</p>
                        <ul className="space-y-1">
                          {partnership.benefits.map((benefit, benefitIndex) => (
                            <li key={benefitIndex} className="text-xs text-muted-foreground">
                              • {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="text-xs">
                          {partnership.commitment}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button asChild size="lg">
                <Link href="/contact">
                  <Building className="mr-2 h-5 w-5" />
                  Discuss Partnership Opportunities
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Volunteer Process */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-primary/5 via-hope/5 to-compassion/5">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">How to Get Started</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Our simple process ensures you're prepared and confident to make a positive impact.
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              <Card className="text-center">
                <CardContent className="p-6">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg mb-4">
                    1
                  </div>
                  <h3 className="font-semibold mb-2">Apply Online</h3>
                  <p className="text-sm text-muted-foreground">
                    Complete our volunteer application form and tell us about your interests and availability.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="p-6">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-hope text-white font-bold text-lg mb-4">
                    2
                  </div>
                  <h3 className="font-semibold mb-2">Background Check</h3>
                  <p className="text-sm text-muted-foreground">
                    Complete required background checks and provide references for child safety.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="p-6">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-trust text-white font-bold text-lg mb-4">
                    3
                  </div>
                  <h3 className="font-semibold mb-2">Orientation & Training</h3>
                  <p className="text-sm text-muted-foreground">
                    Attend orientation sessions and receive specialized training for your role.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="p-6">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-compassion text-white font-bold text-lg mb-4">
                    4
                  </div>
                  <h3 className="font-semibold mb-2">Start Volunteering</h3>
                  <p className="text-sm text-muted-foreground">
                    Begin making a difference in children's lives with ongoing support from our team.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Make a Difference?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Join our community of volunteers and partners who are transforming children's lives every day.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/contact">
                  <Users className="mr-2 h-5 w-5" />
                  Start Your Volunteer Journey
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/donate">
                  <Heart className="mr-2 h-5 w-5" />
                  Support Through Donations
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
  
    </div>
  )
}
