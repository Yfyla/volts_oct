import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ScrollBackground from "@/components/scroll-background"
import Link from "next/link"

const healthSolutions = [
  {
    title: "Connected & Optimized Health System",
    description:
      "Develop a seamless, automated healthcare ecosystem with EMRs, telemedicine, and AI-powered solutions to improve efficiency and accessibility.",
    highlights: [
      "Enable secure data exchange among providers, insurers, and government agencies",
      "Seamless integration with existing systems",
      "HIPAA compliant infrastructure",
      "Real-time data synchronization",
    ],
  },
  {
    title: "Data-Driven Health Outcomes",
    description:
      "Use dashboards and analytics to track health trends, shape policies, and enhance proactive healthcare management.",
    highlights: [
      "Leverage big data and AI for better resource allocation",
      "Improved patient outcomes",
      "Predictive analytics for disease prevention",
      "Comprehensive health trend analysis",
    ],
  },
  {
    title: "Health Financing & Cost Efficiency",
    description:
      "Streamline claims processing, optimize healthcare spending, and ensure sustainable funding through digital solutions.",
    highlights: [
      "Implement transparent financial systems",
      "Reduce waste and improve resource allocation",
      "Automated claims processing",
      "Cost optimization algorithms",
    ],
  },
]

export default function Health() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <ScrollBackground>
        <section className="pt-32 pb-28 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="mb-16">
              <p className="text-sm font-semibold text-accent uppercase tracking-wider mb-4">Health Solutions</p>
              <h1 className="text-6xl sm:text-7xl font-bold mb-6 text-balance">AI-Integrated Healthcare</h1>
              <p className="text-xl text-muted leading-relaxed max-w-2xl">
                Systems designed to improve efficiency, accessibility, and patient outcomes with advanced technology
              </p>
            </div>

            <div className="space-y-8">
              {healthSolutions.map((solution, idx) => (
                <div
                  key={idx}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-10 hover:border-accent/50 transition group"
                >
                  <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">{solution.title}</h2>
                  <p className="text-lg text-muted mb-8 leading-relaxed">{solution.description}</p>

                  <div className="space-y-4">
                    {solution.highlights.map((highlight, i) => (
                      <div key={i} className="flex gap-4">
                        <span className="text-accent font-bold text-xl flex-shrink-0">→</span>
                        <span className="text-base leading-relaxed">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-20 bg-accent/10 border border-accent/30 rounded-xl p-12 text-center">
              <h3 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Transform Healthcare?</h3>
              <p className="text-lg text-muted mb-8 leading-relaxed max-w-2xl mx-auto">
                Let's discuss how our AI-integrated health solutions can benefit your organization and improve patient
                care.
              </p>
              <Link
                href="/contact"
                className="px-8 py-4 bg-accent text-background rounded-full font-bold text-lg hover:bg-accent/90 transition inline-block"
              >
                Schedule a Demo
              </Link>
            </div>
          </div>
        </section>
      </ScrollBackground>

      <Footer />
    </main>
  )
}
