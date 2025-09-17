import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Download, ExternalLink, BookOpen, Users, Heart, Shield, Phone } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Resources - Hope Haven Children's Home",
  description:
    "Access helpful resources including annual reports, child welfare information, parenting guides, and support services.",
}

const annualReports = [
  {
    year: "2023",
    title: "Annual Impact Report 2023",
    description: "Our comprehensive overview of programs, achievements, and financial transparency for 2023.",
    size: "2.4 MB",
    pages: "32 pages",
    highlights: ["Served 127 children", "$2.1M in donations", "98% success rate"],
  },
  {
    year: "2022",
    title: "Annual Impact Report 2022",
    description: "Detailed report showcasing our growth and impact throughout 2022.",
    size: "2.1 MB",
    pages: "28 pages",
    highlights: ["Served 115 children", "$1.8M in donations", "96% success rate"],
  },
  {
    year: "2021",
    title: "Annual Impact Report 2021",
    description: "Our resilience and adaptation during challenging times in 2021.",
    size: "1.9 MB",
    pages: "26 pages",
    highlights: ["Served 108 children", "$1.6M in donations", "94% success rate"],
  },
]

const resourceCategories = [
  {
    icon: BookOpen,
    title: "Educational Resources",
    description: "Guides and materials for child development and education",
    color: "text-primary",
    bgColor: "bg-primary/10",
    resources: [
      { name: "Child Development Milestones Guide", type: "PDF", size: "1.2 MB" },
      { name: "Educational Support Strategies", type: "PDF", size: "890 KB" },
      { name: "Learning Disabilities Resource Kit", type: "PDF", size: "2.1 MB" },
      { name: "Homework Help Guidelines", type: "PDF", size: "650 KB" },
    ],
  },
  {
    icon: Users,
    title: "Family Support",
    description: "Resources for families and caregivers",
    color: "text-hope",
    bgColor: "bg-hope/10",
    resources: [
      { name: "Parenting in Crisis Situations", type: "PDF", size: "1.5 MB" },
      { name: "Building Resilient Families", type: "PDF", size: "1.1 MB" },
      { name: "Communication Strategies", type: "PDF", size: "780 KB" },
      { name: "Family Counseling Resources", type: "PDF", size: "920 KB" },
    ],
  },
  {
    icon: Heart,
    title: "Mental Health",
    description: "Mental health and wellness resources",
    color: "text-trust",
    bgColor: "bg-trust/10",
    resources: [
      { name: "Trauma-Informed Care Guide", type: "PDF", size: "1.8 MB" },
      { name: "Children's Mental Health Toolkit", type: "PDF", size: "2.3 MB" },
      { name: "Coping Strategies for Children", type: "PDF", size: "1.0 MB" },
      { name: "Crisis Intervention Protocols", type: "PDF", size: "1.4 MB" },
    ],
  },
  {
    icon: Shield,
    title: "Child Safety",
    description: "Safety protocols and protection resources",
    color: "text-compassion",
    bgColor: "bg-compassion/10",
    resources: [
      { name: "Child Protection Guidelines", type: "PDF", size: "1.6 MB" },
      { name: "Internet Safety for Children", type: "PDF", size: "850 KB" },
      { name: "Emergency Response Procedures", type: "PDF", size: "1.2 MB" },
      { name: "Reporting Suspected Abuse", type: "PDF", size: "700 KB" },
    ],
  },
]

const externalResources = [
  {
    name: "National Child Welfare Information Gateway",
    description: "Comprehensive resource for child welfare information and services",
    url: "https://www.childwelfare.gov",
    category: "Government Resource",
  },
  {
    name: "Children's Defense Fund",
    description: "Advocacy organization working to ensure every child has a healthy start",
    url: "https://www.childrensdefense.org",
    category: "Advocacy",
  },
  {
    name: "National Center for Missing & Exploited Children",
    description: "Resources for child safety and protection",
    url: "https://www.missingkids.org",
    category: "Safety",
  },
  {
    name: "Child Mind Institute",
    description: "Mental health resources and support for children and families",
    url: "https://childmind.org",
    category: "Mental Health",
  },
  {
    name: "Zero to Three",
    description: "Early childhood development resources and research",
    url: "https://www.zerotothree.org",
    category: "Early Childhood",
  },
  {
    name: "National Association of Social Workers",
    description: "Professional resources and standards for social work practice",
    url: "https://www.socialworkers.org",
    category: "Professional",
  },
]

const emergencyContacts = [
  {
    name: "National Child Abuse Hotline",
    number: "1-800-4-A-CHILD (1-800-422-4453)",
    description: "24/7 crisis counseling and professional support",
    available: "24/7",
  },
  {
    name: "National Suicide Prevention Lifeline",
    number: "988",
    description: "Free and confidential emotional support",
    available: "24/7",
  },
  {
    name: "Crisis Text Line",
    number: "Text HOME to 741741",
    description: "Free, 24/7 support for people in crisis",
    available: "24/7",
  },
  {
    name: "National Runaway Safeline",
    number: "1-800-RUNAWAY (1-800-786-2929)",
    description: "Support for runaway and homeless youth",
    available: "24/7",
  },
]

export default function ResourcesPage() {
  return (
    <div className="min-h-screen">
  
      <main>
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-background via-background to-secondary/20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              Helpful <span className="text-primary">Resources</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Access our comprehensive collection of resources including annual reports, educational materials, family
              support guides, and emergency contacts to help children and families thrive.
            </p>
          </div>
        </section>

        {/* Annual Reports */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Annual Reports</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Transparency is important to us. Review our annual impact reports to see how your support creates
                lasting change.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {annualReports.map((report, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className="text-lg font-bold px-3 py-1">
                        {report.year}
                      </Badge>
                      <FileText className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{report.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 text-sm">{report.description}</p>

                    <div className="space-y-3">
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>{report.pages}</span>
                        <span>{report.size}</span>
                      </div>

                      <div className="space-y-1">
                        <p className="text-sm font-medium">Key Highlights:</p>
                        {report.highlights.map((highlight, highlightIndex) => (
                          <p key={highlightIndex} className="text-xs text-muted-foreground">
                            • {highlight}
                          </p>
                        ))}
                      </div>

                      <Button className="w-full bg-transparent" variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Download Report
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Resource Categories */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Resource Library</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Download helpful guides, toolkits, and educational materials to support children and families.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {resourceCategories.map((category, index) => {
                const Icon = category.icon
                return (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center space-x-3">
                        <div
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${category.bgColor}`}
                        >
                          <Icon className={`h-5 w-5 ${category.color}`} />
                        </div>
                        <div>
                          <CardTitle>{category.title}</CardTitle>
                          <p className="text-sm text-muted-foreground">{category.description}</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {category.resources.map((resource, resourceIndex) => (
                          <div
                            key={resourceIndex}
                            className="flex items-center justify-between p-3 bg-background rounded-lg border"
                          >
                            <div className="flex-1">
                              <p className="font-medium text-sm">{resource.name}</p>
                              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                                <Badge variant="outline" className="text-xs">
                                  {resource.type}
                                </Badge>
                                <span>{resource.size}</span>
                              </div>
                            </div>
                            <Button size="sm" variant="ghost">
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* External Resources */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">External Resources</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Trusted organizations and websites that provide additional support and information for child welfare.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {externalResources.map((resource, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <Badge variant="secondary" className="text-xs">
                        {resource.category}
                      </Badge>
                      <ExternalLink className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <h3 className="font-semibold mb-2">{resource.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{resource.description}</p>
                    <Button asChild variant="outline" size="sm" className="w-full bg-transparent">
                      <a href={resource.url} target="_blank" rel="noopener noreferrer">
                        Visit Website
                        <ExternalLink className="ml-2 h-3 w-3" />
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Emergency Contacts */}
        <section className="py-16 md:py-24 bg-destructive/5">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-destructive">Emergency Contacts</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                If you or someone you know needs immediate help, please contact these 24/7 crisis support services.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {emergencyContacts.map((contact, index) => (
                <Card key={index} className="border-destructive/20">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-3">
                      <Phone className="h-5 w-5 text-destructive mt-1 flex-shrink-0" />
                      <div className="flex-1">
                        <h3 className="font-semibold text-destructive mb-1">{contact.name}</h3>
                        <p className="text-lg font-bold mb-2">{contact.number}</p>
                        <p className="text-sm text-muted-foreground mb-2">{contact.description}</p>
                        <Badge variant="outline" className="text-xs">
                          Available {contact.available}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-8">
              <p className="text-sm text-muted-foreground">
                In case of immediate danger, please call 911 or your local emergency services.
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-primary/5 via-hope/5 to-compassion/5">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Need Additional Support?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Can't find what you're looking for? Our team is here to help connect you with the right resources.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/contact">
                  <Phone className="mr-2 h-5 w-5" />
                  Contact Our Team
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/donate">
                  <Heart className="mr-2 h-5 w-5" />
                  Support Our Mission
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
   
    </div>
  )
}
