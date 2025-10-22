import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import Services from "@/components/services"
import HealthSection from "@/components/health-section"
import CustomersSection from "@/components/customers-section"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"
import ScrollBackground from "@/components/scroll-background"
import DigitalGrain from "@/components/digital-grain"

const sectionColors = ["#0a0a0a", "#0f172a", "#1a1a2e", "#16213e", "#0f3460", "#0a0a0a"]

export default function Home() {
  return (
    <main className="min-h-screen">
      <DigitalGrain />
      <Navigation />
      <ScrollBackground sectionIndex={0} colors={sectionColors}>
        <Hero />
      </ScrollBackground>
      <ScrollBackground sectionIndex={1} colors={sectionColors}>
        <Services />
      </ScrollBackground>
      <ScrollBackground sectionIndex={2} colors={sectionColors}>
        <HealthSection />
      </ScrollBackground>
      <ScrollBackground sectionIndex={3} colors={sectionColors}>
        <CustomersSection />
      </ScrollBackground>
      <ScrollBackground sectionIndex={4} colors={sectionColors}>
        <ContactSection />
      </ScrollBackground>
      <ScrollBackground sectionIndex={5} colors={sectionColors}>
        <Footer />
      </ScrollBackground>
    </main>
  )
}
