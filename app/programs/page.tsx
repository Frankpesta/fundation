import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Home, GraduationCap, Stethoscope, Palette, Users, Heart, Clock, CheckCircle } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Our Programs - Cainsfundation",
  description:
    "Discover our comprehensive programs including shelter, education, healthcare, arts, and life skills training for children in need.",
}

const programs = [
  {
    id: "shelter",
    icon: Home,
    title: "Shelter & Care",
    subtitle: "Safe Haven for Every Child",
    description:
      "Our residential program provides 24/7 care in a loving, family-like environment where children feel safe, valued, and supported.",
    image: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    stats: {
      current: "45 children currently housed",
      capacity: "60 bed capacity",
      ratio: "1:6 staff-to-child ratio",
    },
    features: [
      "24/7 supervised care and support",
      "Nutritious meals and snacks daily",
      "Safe, comfortable living spaces",
      "Family-style environment",
      "Individual care plans",
      "Emergency placement services",
    ],
    impact: "Over 250 children have found safety and stability in our residential program since 2010.",
    color: "text-primary",
    bgColor: "bg-primary/10",
    borderColor: "border-primary/20",
  },
  {
    id: "education",
    icon: GraduationCap,
    title: "Education Support",
    subtitle: "Building Bright Futures",
    description:
      "Comprehensive educational support including schooling, tutoring, scholarships, and specialized learning programs tailored to each child's needs.",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    stats: {
      current: "100% graduation rate",
      capacity: "180 students graduated",
      ratio: "1:4 tutor-to-student ratio",
    },
    features: [
      "On-site tutoring and homework help",
      "Scholarship programs for higher education",
      "Special needs educational support",
      "Computer and digital literacy training",
      "Career guidance and counseling",
      "Partnership with local schools",
    ],
    impact: "98% of our graduates continue to higher education or vocational training programs.",
    color: "text-hope",
    bgColor: "bg-hope/10",
    borderColor: "border-hope/20",
  },
  {
    id: "healthcare",
    icon: Stethoscope,
    title: "Healthcare Services",
    subtitle: "Comprehensive Wellness Care",
    description:
      "Complete healthcare services including regular checkups, mental health support, emergency care, and specialized medical treatments.",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    stats: {
      current: "1,200+ checkups annually",
      capacity: "24/7 medical support",
      ratio: "2 full-time medical staff",
    },
    features: [
      "Regular health screenings and checkups",
      "Mental health counseling and therapy",
      "Emergency medical care",
      "Dental and vision care",
      "Nutrition and wellness education",
      "Specialized treatment coordination",
    ],
    impact: "100% of children receive comprehensive healthcare coverage and regular wellness monitoring.",
    color: "text-trust",
    bgColor: "bg-trust/10",
    borderColor: "border-trust/20",
  },
  {
    id: "arts",
    icon: Palette,
    title: "Arts & Recreation",
    subtitle: "Creative Expression & Growth",
    description:
      "Creative programs including music, art, sports, and cultural activities that help children discover their talents and build confidence.",
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    stats: {
      current: "15 scholarship winners",
      capacity: "8 different programs",
      ratio: "Multiple activity options daily",
    },
    features: [
      "Music lessons and choir programs",
      "Visual arts and crafts workshops",
      "Sports and physical activities",
      "Drama and performance arts",
      "Cultural celebration events",
      "Talent showcase opportunities",
    ],
    impact: "Over 50 children have received arts scholarships and recognition for their creative achievements.",
    color: "text-compassion",
    bgColor: "bg-compassion/10",
    borderColor: "border-compassion/20",
  },
  {
    id: "life-skills",
    icon: Users,
    title: "Life Skills Training",
    subtitle: "Preparing for Independence",
    description:
      "Comprehensive life skills and vocational training programs that prepare older children for successful independent living and career development.",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    stats: {
      current: "95% successful transitions",
      capacity: "25 teens in program",
      ratio: "Individual mentorship",
    },
    features: [
      "Financial literacy and budgeting",
      "Job readiness and interview skills",
      "Cooking and household management",
      "Technology and computer skills",
      "Communication and social skills",
      "Mentorship and career guidance",
    ],
    impact: "95% of program graduates successfully transition to independent living or higher education.",
    color: "text-warmth",
    bgColor: "bg-warmth/10",
    borderColor: "border-warmth/20",
  },
]

export default function ProgramsPage() {
  return (
    <div className="min-h-screen">
      <main>
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-background via-background to-secondary/20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              Comprehensive <span className="text-primary">Care Programs</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Our holistic approach addresses every aspect of a child's development through specialized programs
              designed to nurture growth, build confidence, and create lasting positive change.
            </p>
          </div>
        </section>

        {/* Programs Overview */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid gap-16">
              {programs.map((program, index) => {
                const Icon = program.icon
                const isEven = index % 2 === 0

                return (
                  <div
                    key={program.id}
                    className={`grid lg:grid-cols-2 gap-12 items-center ${!isEven ? "lg:grid-flow-col-dense" : ""}`}
                  >
                    {/* Content */}
                    <div className={`space-y-6 ${!isEven ? "lg:col-start-2" : ""}`}>
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                          <div
                            className={`inline-flex h-12 w-12 items-center justify-center rounded-lg ${program.bgColor}`}
                          >
                            <Icon className={`h-6 w-6 ${program.color}`} />
                          </div>
                          <div>
                            <h2 className="text-3xl font-bold">{program.title}</h2>
                            <p className={`text-lg font-medium ${program.color}`}>{program.subtitle}</p>
                          </div>
                        </div>

                        <p className="text-lg text-muted-foreground text-pretty">{program.description}</p>
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className={`p-4 rounded-lg border ${program.borderColor} ${program.bgColor}`}>
                          <div className={`text-lg font-bold ${program.color}`}>{program.stats.current}</div>
                        </div>
                        <div className={`p-4 rounded-lg border ${program.borderColor} ${program.bgColor}`}>
                          <div className={`text-lg font-bold ${program.color}`}>{program.stats.capacity}</div>
                        </div>
                        <div className={`p-4 rounded-lg border ${program.borderColor} ${program.bgColor}`}>
                          <div className={`text-lg font-bold ${program.color}`}>{program.stats.ratio}</div>
                        </div>
                      </div>

                      {/* Features */}
                      <div>
                        <h3 className="font-semibold mb-3">Program Features:</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {program.features.map((feature, featureIndex) => (
                            <div key={featureIndex} className="flex items-start space-x-2">
                              <CheckCircle className={`h-4 w-4 ${program.color} mt-0.5 flex-shrink-0`} />
                              <span className="text-sm text-muted-foreground">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Impact */}
                      <div className={`p-4 rounded-lg ${program.bgColor} border ${program.borderColor}`}>
                        <h4 className={`font-semibold ${program.color} mb-2`}>Impact & Success</h4>
                        <p className="text-sm text-muted-foreground">{program.impact}</p>
                      </div>
                    </div>

                    {/* Image */}
                    <div className={!isEven ? "lg:col-start-1 lg:row-start-1" : ""}>
                      <img
                        src={program.image || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"}
                        alt={`${program.title} program at Hope Haven`}
                        className="w-full h-[400px] object-cover rounded-2xl shadow-lg"
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Program Schedule */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Daily Program Schedule</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Our structured daily routine ensures children receive comprehensive care and support throughout the day.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-primary" />
                    <span>Morning (6:00 AM - 12:00 PM)</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Wake up and morning routine</li>
                    <li>• Nutritious breakfast</li>
                    <li>• School preparation and attendance</li>
                    <li>• Educational activities</li>
                    <li>• Mid-morning snack</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-hope" />
                    <span>Afternoon (12:00 PM - 6:00 PM)</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Lunch and rest time</li>
                    <li>• Homework and tutoring</li>
                    <li>• Arts and recreation activities</li>
                    <li>• Life skills training</li>
                    <li>• Outdoor play and sports</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-compassion" />
                    <span>Evening (6:00 PM - 9:00 PM)</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Dinner and family time</li>
                    <li>• Individual counseling sessions</li>
                    <li>• Quiet activities and reading</li>
                    <li>• Personal care and hygiene</li>
                    <li>• Bedtime routine</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-primary/5 via-hope/5 to-compassion/5">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Support Our Programs</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Your support helps us maintain and expand these vital programs that transform children's lives every day.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/donate">
                  <Heart className="mr-2 h-5 w-5" />
                  Donate to Programs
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
