"use client"

const services = [
  {
    title: "AI-Powered Influencer Creation",
    description: "Create hyper-realistic virtual influencers tailored to your brand's identity and target audience.",
    features: [
      "Custom personality development based on your brand values",
      "Photorealistic appearance with unique visual identity",
      "Content generation and social media strategy",
      "Ongoing management and performance analytics",
    ],
    icon: "✨",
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
    icon: "🎯",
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
    icon: "📊",
  },
]

export default function Services() {
  return (
    <section id="services" className="py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-indigo-400 text-sm font-semibold tracking-widest uppercase">Our Services</span>
          <h2 className="text-5xl sm:text-6xl font-bold mb-6 text-gray-50 leading-tight">Comprehensive AI Solutions</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
            Designed to elevate your brand and business with cutting-edge technology and proven strategies
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:border-indigo-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 group"
            >
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-50">{service.title}</h3>
              <p className="text-gray-300 mb-8 leading-relaxed">{service.description}</p>
              <ul className="space-y-4 mb-8">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex gap-3 text-sm text-gray-300">
                    <span className="text-indigo-400 font-bold flex-shrink-0">✓</span>
                    <span className="leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="text-indigo-400 hover:text-indigo-300 transition font-semibold inline-flex items-center gap-2"
              >
                Learn More <span>→</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
