import { CardContent, CardHeader, CardTitle, GlassCard, GlassCardStrong } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Home, GraduationCap, Stethoscope, Palette, Users, ArrowRight } from "lucide-react"
import Link from "next/link"

const programs = [
  {
    icon: Home,
    title: "Shelter & Care",
    description: "Safe, loving homes with 24/7 care, nutritious meals, and a family environment.",
    impact: "45 children currently housed",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: GraduationCap,
    title: "Education",
    description: "Quality schooling, tutoring, scholarships, and educational support programs.",
    impact: "100% graduation rate",
    color: "text-hope",
    bgColor: "bg-hope/10",
  },
  {
    icon: Stethoscope,
    title: "Healthcare",
    description: "Regular medical checkups, mental health support, and emergency medical care.",
    impact: "1,200+ checkups annually",
    color: "text-trust",
    bgColor: "bg-trust/10",
  },
  {
    icon: Palette,
    title: "Arts & Recreation",
    description: "Creative expression through arts, music, sports, and cultural activities.",
    impact: "15 scholarship winners",
    color: "text-compassion",
    bgColor: "bg-compassion/10",
  },
  {
    icon: Users,
    title: "Life Skills",
    description: "Vocational training, mentorship, and preparation for independent living.",
    impact: "95% successful transitions",
    color: "text-warmth",
    bgColor: "bg-warmth/10",
  },
]

export function ProgramsPreview() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-muted/50 via-secondary/30 to-accent/20 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-compassion/5 via-primary/10 to-trust/5"></div>
      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Our <span className="text-primary">Comprehensive Programs</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            We provide holistic care that addresses every aspect of a child's development and well-being.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {programs.map((program, index) => {
            const Icon = program.icon
            return (
              <GlassCard key={index}>
                <CardHeader>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 shadow-lg mb-4">
                    <Icon className={`h-6 w-6 ${program.color}`} />
                  </div>
                  <CardTitle className="text-xl">{program.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 text-pretty">{program.description}</p>
                  <div className={`text-sm font-medium ${program.color}`}>{program.impact}</div>
                </CardContent>
              </GlassCard>
            )
          })}

          <GlassCardStrong className="bg-gradient-to-br from-primary/20 to-primary/10 text-foreground border-primary/30">
            <CardContent className="p-6 text-center">
              <div className="mb-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20 backdrop-blur-sm border border-primary/30 mb-4 shadow-lg">
                  <ArrowRight className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Learn More</h3>
                <p className="text-muted-foreground mb-4">
                  Discover how our programs create lasting change in children's lives.
                </p>
                <Button asChild variant="default" className="w-full">
                  <Link href="/programs">View All Programs</Link>
                </Button>
              </div>
            </CardContent>
          </GlassCardStrong>
        </div>
      </div>
    </section>
  )
}
