import { MembershipForm } from "@/components/membership-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart, Star, Crown, Gem } from "lucide-react"

export default function FansPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-accent/30">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80')] opacity-5 bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-hope/10 to-compassion/5"></div>
        
        <div className="container mx-auto px-4 py-16 relative">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 glass-card text-primary px-6 py-3 rounded-full text-lg font-medium shadow-lg">
              <Heart className="h-5 w-5" />
              <span>Join Our Fan Community</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-balance leading-tight">
              Become a <span className="text-primary">Super Fan</span>
            </h1>
            
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed max-w-2xl mx-auto">
              Join our exclusive fan community and get access to special events, meet & greets, 
              exclusive content, and be part of something truly special.
            </p>
          </div>
        </div>
      </section>

      {/* Membership Tiers Preview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Choose Your Membership</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Select the membership tier that best fits your passion and budget
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
            {/* Regular Tier */}
            <Card className="relative glass-subtle hover:glass-card transition-all duration-300">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">Regular</CardTitle>
                <CardDescription className="text-3xl font-bold text-primary">$800</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Welcome kit</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Access to exclusive content</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Early ticket access</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* VIP Tier */}
            <Card className="relative glass-subtle hover:glass-card transition-all duration-300 border-primary/30">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <div className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                  <Star className="h-4 w-4" />
                  <span>Most Popular</span>
                </div>
              </div>
              <CardHeader className="text-center pb-4 pt-6">
                <div className="mx-auto w-16 h-16 bg-hope/20 rounded-full flex items-center justify-center mb-4">
                  <Star className="h-8 w-8 text-hope" />
                </div>
                <CardTitle className="text-2xl">VIP</CardTitle>
                <CardDescription className="text-3xl font-bold text-hope">$2,550</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-hope rounded-full"></div>
                    <span>All Regular benefits</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-hope rounded-full"></div>
                    <span>Signed photo</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-hope rounded-full"></div>
                    <span>Priority seating at concerts</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-hope rounded-full"></div>
                    <span>Meet & greet digital opportunity</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-hope rounded-full"></div>
                    <span>Backstage experience</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-hope rounded-full"></div>
                    <span>Personalized video message</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* VVIP Tier */}
            <Card className="relative glass-subtle hover:glass-card transition-all duration-300 border-warmth/30">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <div className="bg-warmth text-white px-4 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                  <Crown className="h-4 w-4" />
                  <span>Premium</span>
                </div>
              </div>
              <CardHeader className="text-center pb-4 pt-6">
                <div className="mx-auto w-16 h-16 bg-warmth/20 rounded-full flex items-center justify-center mb-4">
                  <Crown className="h-8 w-8 text-warmth" />
                </div>
                <CardTitle className="text-2xl">VVIP</CardTitle>
                <CardDescription className="text-3xl font-bold text-warmth">$6,000</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-warmth rounded-full"></div>
                    <span>All VIP benefits</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-warmth rounded-full"></div>
                    <span>Backstage pass</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-warmth rounded-full"></div>
                    <span>Exclusive merchandise</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-warmth rounded-full"></div>
                    <span>Meet & greet opportunity</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-warmth rounded-full"></div>
                    <span>Surprise package</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Subscription Options */}
          <div className="text-center glass-subtle p-6 rounded-lg max-w-2xl mx-auto">
            <p className="text-muted-foreground">
              <strong>Flexible Payment Options:</strong> 3 months, 6 months & 1 year subscriptions 
              also available at discounted prices. Contact us for details.
            </p>
          </div>
        </div>
      </section>

      {/* Membership Form */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Join Our Fan Community</h2>
              <p className="text-lg text-muted-foreground">
                Fill out the form below to become an official member
              </p>
            </div>
            
            <MembershipForm />
          </div>
        </div>
      </section>
    </div>
  )
}
