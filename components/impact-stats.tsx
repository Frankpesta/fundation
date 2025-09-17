"use client"

import { useEffect, useState } from "react"
import { CardContent, GlassCard } from "@/components/ui/card"
import { Heart, Users, GraduationCap, Home, Stethoscope, Trophy } from "lucide-react"

const stats = [
  {
    icon: Users,
    value: 250,
    label: "Children Helped",
    description: "Lives transformed through our programs",
    color: "text-primary",
  },
  {
    icon: Home,
    value: 45,
    label: "Current Residents",
    description: "Children currently in our care",
    color: "text-hope",
  },
  {
    icon: GraduationCap,
    value: 180,
    label: "Graduated Students",
    description: "Children who completed education",
    color: "text-compassion",
  },
  {
    icon: Stethoscope,
    value: 1200,
    label: "Medical Checkups",
    description: "Healthcare services provided",
    color: "text-trust",
  },
  {
    icon: Trophy,
    value: 95,
    label: "Success Stories",
    description: "Children who found loving families",
    color: "text-warmth",
  },
  {
    icon: Heart,
    value: 15,
    label: "Years of Service",
    description: "Dedicated to child welfare",
    color: "text-primary",
  },
]

function AnimatedCounter({ value, duration = 2000 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime: number
    let animationFrame: number

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)

      setCount(Math.floor(progress * value))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [value, duration])

  return <span>{count}</span>
}

export function ImpactStats() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-muted/50 via-secondary/30 to-accent/20 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-hope/10 to-compassion/5"></div>
      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Our Impact in <span className="text-primary">Numbers</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Every number represents a life touched, a dream fulfilled, and a future made brighter.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <GlassCard key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <div
                      className={`inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm border border-white/30 shadow-lg ${stat.color}`}
                    >
                      <Icon className="h-8 w-8" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className={`text-4xl font-bold ${stat.color}`}>
                      <AnimatedCounter value={stat.value} />
                      {stat.label === "Success Stories" && "%"}
                      {stat.label === "Children Helped" && "+"}
                    </div>
                    <div className="font-semibold text-foreground">{stat.label}</div>
                    <div className="text-sm text-muted-foreground">{stat.description}</div>
                  </div>
                </CardContent>
              </GlassCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
