const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Marketing Director",
    company: "TechBrand Co.",
    content:
      "Volts AI transformed our marketing strategy. The virtual influencers generated 3x more engagement than traditional campaigns.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "CEO",
    company: "HealthTech Solutions",
    content: "The integrated health system has streamlined our operations and improved patient outcomes significantly.",
    rating: 5,
  },
  {
    name: "Emma Rodriguez",
    role: "Brand Manager",
    company: "Fashion Forward",
    content: "Working with Volts AI's synthetic influencers was seamless. The ROI exceeded our expectations by 250%.",
    rating: 5,
  },
  {
    name: "David Park",
    role: "Operations Manager",
    company: "MediCare Plus",
    content: "The data-driven health outcomes dashboard has been invaluable for our decision-making process.",
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-indigo-400 text-sm font-semibold tracking-widest uppercase">Success Stories</span>
          <h2 className="text-5xl sm:text-6xl font-bold mb-6 text-white leading-tight">Customer Reviews</h2>
          <p className="text-gray-300 text-lg">Trusted by leading brands and healthcare providers worldwide</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:border-indigo-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-indigo-400 text-xl">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-lg mb-8 text-gray-200 leading-relaxed text-balance">{testimonial.content}</p>
              <div className="border-t border-white/10 pt-6">
                <p className="font-semibold text-white">{testimonial.name}</p>
                <p className="text-sm text-gray-400">
                  {testimonial.role} at {testimonial.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
