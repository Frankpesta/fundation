import { Button } from "@/components/ui/button"
import { Heart, Users, GraduationCap, Shield } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-secondary/20 to-accent/30">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80')] opacity-5 bg-cover bg-center"></div>
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-hope/10 to-compassion/5"></div>

      <div className="container mx-auto px-4 py-16 md:py-24 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 glass-card text-primary px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                <Heart className="h-4 w-4" />
                <span>Transforming Lives Since 2010</span>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold text-balance leading-tight">
                Every Child Deserves a <span className="text-primary">Bright Future</span>
              </h1>

              <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
                At Cainsfundation, we provide shelter, education, healthcare, and most importantly, love to
                children who need it most. Together, we can transform young lives and build a better tomorrow.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div className="text-center glass-subtle p-4 rounded-lg">
                <div className="text-2xl md:text-3xl font-bold text-primary">250+</div>
                <div className="text-sm text-muted-foreground">Children Helped</div>
              </div>
              <div className="text-center glass-subtle p-4 rounded-lg">
                <div className="text-2xl md:text-3xl font-bold text-hope">15</div>
                <div className="text-sm text-muted-foreground">Years of Service</div>
              </div>
              <div className="text-center glass-subtle p-4 rounded-lg">
                <div className="text-2xl md:text-3xl font-bold text-compassion">98%</div>
                <div className="text-sm text-muted-foreground">Success Rate</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 shadow-lg">
                <Link href="/donate">
                  <Heart className="mr-2 h-5 w-5" />
                  Donate Now
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="text-lg px-8 glass-subtle hover:glass-card transition-all duration-300 bg-transparent"
              >
                <Link href="/fans">Join Our Fan Community</Link>
              </Button>
            </div>

            <div className="glass-subtle p-4 rounded-lg">
              <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Shield className="h-4 w-4 text-trust" />
                  <span>100% Transparent</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-compassion" />
                  <span>Community Verified</span>
                </div>
                <div className="flex items-center space-x-2">
                  <GraduationCap className="h-4 w-4 text-hope" />
                  <span>Education Focused</span>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                alt="Happy children at Cainsfundation"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>

            <div className="absolute -bottom-6 -left-6 glass-strong rounded-xl p-6 shadow-2xl max-w-xs">
              <div className="flex items-center space-x-3">
                <div className="h-12 w-12 bg-primary/20 backdrop-blur-sm border border-primary/30 rounded-full flex items-center justify-center shadow-lg">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-white">Sarah's Success</div>
                  <div className="text-sm text-white/80">From our home to university</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
