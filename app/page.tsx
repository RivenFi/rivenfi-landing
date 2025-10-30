import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { ConsumerSection } from "@/components/consumer-section"
import { MerchantSection } from "@/components/merchant-section"
import { Footer } from "@/components/footer"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />
      <HowItWorksSection />
      <ConsumerSection />
      <MerchantSection />
      <Footer />
    </div>
  )
}
