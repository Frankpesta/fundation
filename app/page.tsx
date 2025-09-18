
import { HeroSection } from "@/components/hero-section"
import { ImpactStats } from "@/components/impact-stats"
import { FeaturedStories } from "@/components/featured-stories"
import { ProgramsPreview } from "@/components/programs-preview"
import { CallToAction } from "@/components/call-to-action"


export default function HomePage() {
  return (
    <div className="min-h-screen">

      <main>
        <HeroSection />
        <ImpactStats />
        <ProgramsPreview />
        <CallToAction />
      </main>
 
    </div>
  )
}
