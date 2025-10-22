"use client"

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

export default function HealthSection() {
  return (
    <section id="health" className="py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <p className="text-sm font-semibold text-indigo-400 uppercase tracking-wider mb-4">Health Solutions</p>
          <h2 className="text-5xl sm:text-6xl font-bold mb-6 text-balance text-gray-50">AI-Integrated Healthcare</h2>
          <p className="text-xl text-gray-300 leading-relaxed max-w-2xl">
            Systems designed to improve efficiency, accessibility, and patient outcomes with advanced technology
          </p>
        </div>

        <div className="space-y-8">
          {healthSolutions.map((solution, idx) => (
            <div
              key={idx}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-10 hover:border-indigo-500/50 transition group"
            >
              <h3 className="text-3xl sm:text-4xl font-bold mb-4 text-balance text-gray-50">{solution.title}</h3>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">{solution.description}</p>

              <div className="space-y-4">
                {solution.highlights.map((highlight, i) => (
                  <div key={i} className="flex gap-4">
                    <span className="text-indigo-400 font-bold text-xl flex-shrink-0">→</span>
                    <span className="text-base leading-relaxed text-gray-300">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-indigo-500/10 border border-indigo-500/30 rounded-xl p-12 text-center">
          <h3 className="text-3xl sm:text-4xl font-bold mb-4 text-gray-50">Ready to Transform Healthcare?</h3>
          <p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto">
            Let's discuss how our AI-integrated health solutions can benefit your organization and improve patient care.
          </p>
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-4 bg-indigo-600 text-white rounded-full font-bold text-lg hover:bg-indigo-700 transition inline-block"
          >
            Schedule a Demo
          </button>
        </div>
      </div>
    </section>
  )
}
