"use client"

const customerReviews = [
  {
    name: "Sarah Johnson",
    role: "Marketing Director",
    company: "TechBrand Co.",
    content:
      "Volts AI transformed our marketing strategy. The virtual influencers generated 3x more engagement than traditional campaigns. The team was incredibly responsive and helped us optimize every aspect of our campaigns.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "CEO",
    company: "HealthTech Solutions",
    content:
      "The integrated health system has streamlined our operations and improved patient outcomes significantly. We've seen a 40% reduction in administrative overhead.",
    rating: 5,
  },
  {
    name: "Emma Rodriguez",
    role: "Brand Manager",
    company: "Fashion Forward",
    content:
      "Working with Volts AI's synthetic influencers was seamless. The ROI exceeded our expectations by 250%. The content quality and audience engagement were exceptional.",
    rating: 5,
  },
  {
    name: "David Park",
    role: "Operations Manager",
    company: "MediCare Plus",
    content:
      "The data-driven health outcomes dashboard has been invaluable for our decision-making process. We can now track metrics in real-time and make informed decisions quickly.",
    rating: 5,
  },
  {
    name: "Lisa Anderson",
    role: "VP of Marketing",
    company: "Global Retail Inc.",
    content:
      "The synthetic influencer marketing campaigns have been a game-changer for our brand. We've expanded into new markets with confidence and seen consistent growth.",
    rating: 5,
  },
  {
    name: "James Wilson",
    role: "Healthcare Administrator",
    company: "City Medical Center",
    content:
      "Implementing Volts AI's health financing solution has transformed how we manage costs. Claims processing is now 10x faster and more accurate.",
    rating: 5,
  },
]

export default function CustomersSection() {
  return (
    <section id="customers" className="py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <p className="text-sm font-semibold text-indigo-400 uppercase tracking-wider mb-4">Customer Reviews</p>
          <h2 className="text-5xl sm:text-6xl font-bold mb-6 text-balance text-gray-50">Trusted by Industry Leaders</h2>
          <p className="text-xl text-gray-300 leading-relaxed max-w-2xl">
            Discover how leading brands and healthcare providers worldwide are transforming with Volts AI
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {customerReviews.map((review, idx) => (
            <div
              key={idx}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:border-indigo-500/50 transition group"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <span key={i} className="text-indigo-400 text-2xl">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-lg mb-8 text-balance leading-relaxed text-gray-300">{review.content}</p>
              <div className="border-t border-white/10 pt-6">
                <p className="font-bold text-lg text-gray-50">{review.name}</p>
                <p className="text-sm text-gray-400">{review.role}</p>
                <p className="text-sm text-indigo-400 font-semibold">{review.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
