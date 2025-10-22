import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ScrollBackground from "@/components/scroll-background"
import Link from "next/link"

const serviceDetails = [
  {
    title: "AI-Powered Influencer Creation",
    description: "Create hyper-realistic virtual influencers tailored to your brand's identity and target audience.",
    features: [
      "Custom personality development based on your brand values",
      "Photorealistic appearance with unique visual identity",
      "Content generation and social media strategy",
      "Ongoing management and performance analytics",
    ],
    benefits: [
      "24/7 content availability",
      "Consistent brand messaging",
      "No scheduling conflicts",
      "Unlimited scalability",
    ],
  },
  {
    title: "Virtual Influencer for Hire",
    description:
      "Access our roster of established virtual influencers with millions of followers across various niches.",
    features: [
      "Access to influencers with millions of followers",
      "Targeted campaigns across multiple platforms",
      "Customized content creation for your brand",
      "Detailed performance metrics and ROI analysis",
    ],
    benefits: ["Immediate market presence", "Pre-built audience", "Proven engagement rates", "Quick campaign launch"],
  },
  {
    title: "Synthetic Influencer Marketing",
    description:
      "Leverage our comprehensive synthetic influencer marketing strategies to create campaigns that drive real results.",
    features: [
      "Strategic campaign planning and execution",
      "Multi-channel content distribution",
      "Real-time engagement and community management",
      "Comprehensive analytics and optimization",
    ],
    benefits: ["Data-driven strategies", "Real-time optimization", "Multi-platform reach", "Measurable ROI"],
  },
]

export default function Services() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <ScrollBackground>
        <section className="pt-32 pb-28 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="mb-16">
              <p className="text-sm font-semibold text-accent uppercase tracking-wider mb-4">Our Services</p>
              <h1 className="text-6xl sm:text-7xl font-bold mb-6 text-balance">Comprehensive AI Solutions</h1>
              <p className="text-xl text-muted leading-relaxed max-w-2xl">
                Designed to elevate your brand and business with cutting-edge artificial intelligence technology
              </p>
            </div>

            <div className="space-y-20">
              {serviceDetails.map((service, idx) => (
                <div key={idx} className="group">
                  <div className="mb-8">
                    <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-balance">{service.title}</h2>
                    <p className="text-lg text-muted leading-relaxed mb-8">{service.description}</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-12">
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:border-accent/50 transition">
                      <h3 className="text-2xl font-bold mb-6">Features</h3>
                      <ul className="space-y-4">
                        {service.features.map((feature, i) => (
                          <li key={i} className="flex gap-4">
                            <span className="text-accent font-bold text-lg flex-shrink-0">✓</span>
                            <span className="text-base leading-relaxed">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:border-accent/50 transition">
                      <h3 className="text-2xl font-bold mb-6">Benefits</h3>
                      <ul className="space-y-4">
                        {service.benefits.map((benefit, i) => (
                          <li key={i} className="flex gap-4">
                            <span className="text-accent font-bold text-lg flex-shrink-0">→</span>
                            <span className="text-base leading-relaxed">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-20 text-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-accent text-background rounded-full font-bold text-lg hover:bg-accent/90 transition inline-block"
              >
                Get Started Today
              </Link>
            </div>
          </div>
        </section>
      </ScrollBackground>

      <Footer />
    </main>
  )
}
