import Link from "next/link"

export default function CTA() {
  return (
    <section className="py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-5xl sm:text-6xl font-bold mb-8 text-white leading-tight">
          Ready to Transform Your Business?
        </h2>
        <p className="text-xl text-gray-300 mb-12 text-balance leading-relaxed">
          Join leading brands and healthcare providers using Volts AI to drive innovation and growth.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link
            href="/contact"
            className="px-8 py-4 bg-indigo-600 text-white rounded-full font-semibold hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Start Your Journey
          </Link>
          <Link
            href="/services"
            className="px-8 py-4 border-2 border-indigo-500 text-indigo-400 rounded-full font-semibold hover:bg-indigo-500/10 transition-all duration-300"
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  )
}
