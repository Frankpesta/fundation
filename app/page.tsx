import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { ImpactStats } from "@/components/impact-stats"
import { FeaturedStories } from "@/components/featured-stories"
import { ProgramsPreview } from "@/components/programs-preview"
import { CallToAction } from "@/components/call-to-action"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <ImpactStats />
        <FeaturedStories />
        <ProgramsPreview />
        <CallToAction />
      </main>
      <Footer />
    </div>
  )
}
