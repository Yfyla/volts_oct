"use client"

import type React from "react"
import { useState } from "react"

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    alert("Thank you for your message! We'll get back to you soon.")
    setFormData({ name: "", email: "", company: "", message: "" })
  }

  return (
    <section id="contact" className="py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-16">
          <p className="text-sm font-semibold text-indigo-400 uppercase tracking-wider mb-4">Get in Touch</p>
          <h2 className="text-5xl sm:text-6xl font-bold mb-6 text-balance text-gray-50">Let's Connect</h2>
          <p className="text-xl text-gray-300 leading-relaxed">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 mb-16">
          <div>
            <label htmlFor="name" className="block text-sm font-bold mb-3 uppercase tracking-wider text-gray-50">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-indigo-500 transition text-base text-gray-50 placeholder-gray-500"
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-bold mb-3 uppercase tracking-wider text-gray-50">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-indigo-500 transition text-base text-gray-50 placeholder-gray-500"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label htmlFor="company" className="block text-sm font-bold mb-3 uppercase tracking-wider text-gray-50">
              Company
            </label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-indigo-500 transition text-base text-gray-50 placeholder-gray-500"
              placeholder="Your company"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-bold mb-3 uppercase tracking-wider text-gray-50">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={6}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-indigo-500 transition resize-none text-base text-gray-50 placeholder-gray-500"
              placeholder="Tell us about your project..."
            />
          </div>

          <button
            type="submit"
            className="w-full px-8 py-4 bg-indigo-600 text-white rounded-lg font-bold text-lg hover:bg-indigo-700 transition"
          >
            Send Message
          </button>
        </form>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 text-center hover:border-indigo-500/50 transition">
            <div className="text-4xl mb-4">✉</div>
            <h3 className="font-bold text-lg mb-2 text-gray-50">Email</h3>
            <p className="text-gray-400">contact@voltsai.com</p>
          </div>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 text-center hover:border-indigo-500/50 transition">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="font-bold text-lg mb-2 text-gray-50">Phone</h3>
            <p className="text-gray-400">+1 (555) 123-4567</p>
          </div>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 text-center hover:border-indigo-500/50 transition">
            <div className="text-4xl mb-4">📍</div>
            <h3 className="font-bold text-lg mb-2 text-gray-50">Location</h3>
            <p className="text-gray-400">San Francisco, CA</p>
          </div>
        </div>
      </div>
    </section>
  )
}
