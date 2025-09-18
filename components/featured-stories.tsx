import { CardContent, GlassCard } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Quote, ArrowRight } from "lucide-react"
import Link from "next/link"

const stories = [
  {
    name: "Sarah M.",
    age: "Now 22",
    story: "Came to us at age 8, graduated with honors, now studying medicine at university.",
    quote: "Cainsfundationdidn't just give me shelter, they gave me a future I never thought possible.",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
    achievement: "Medical Student",
  },
  {
    name: "Michael K.",
    age: "Now 19",
    story: "Arrived as a shy 10-year-old, discovered his passion for technology and coding.",
    quote: "The mentorship program here helped me find my calling. Now I'm building apps to help other kids.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
    achievement: "Software Developer",
  },
  {
    name: "Emma L.",
    age: "Now 16",
    story: "Found her voice through our arts program, now leads the children's choir.",
    quote: "Music saved my life, and Cainsfundationgave me the stage to shine.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
    achievement: "Music Scholarship Winner",
  },
]

export function FeaturedStories() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-background via-secondary/20 to-accent/30 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-trust/5 via-hope/10 to-warmth/5"></div>
      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Stories of <span className="text-primary">Hope & Transformation</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Behind every statistic is a real child with dreams, potential, and a story of resilience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {stories.map((story, index) => (
            <GlassCard key={index} className="overflow-hidden">
              <div className="relative">
                <img
                  src={story.image || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80"}
                  alt={`${story.name} - ${story.achievement}`}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 right-4 glass-strong text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                  {story.achievement}
                </div>
              </div>

              <CardContent className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold mb-1">{story.name}</h3>
                  <p className="text-sm text-muted-foreground">{story.age}</p>
                </div>

                <p className="text-muted-foreground mb-4 text-pretty">{story.story}</p>

                <div className="relative">
                  <Quote className="absolute -top-2 -left-2 h-6 w-6 text-primary/20" />
                  <blockquote className="italic text-foreground pl-4 border-l-2 border-primary/20">
                    "{story.quote}"
                  </blockquote>
                </div>
              </CardContent>
            </GlassCard>
          ))}
        </div>

        <div className="text-center">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="glass-subtle hover:glass-card transition-all duration-300 bg-transparent"
          >
            <Link href="/stories">
              Read More Stories
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
