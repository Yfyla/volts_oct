"use client"

import type React from "react"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ScrollBackground from "@/components/scroll-background"
import { useState } from "react"

export default function Contact() {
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
    <main className="min-h-screen bg-background">
      <Navigation />

      <ScrollBackground>
        <section className="pt-32 pb-28 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="mb-16">
              <p className="text-sm font-semibold text-accent uppercase tracking-wider mb-4">Get in Touch</p>
              <h1 className="text-6xl sm:text-7xl font-bold mb-6 text-balance">Let's Connect</h1>
              <p className="text-xl text-muted leading-relaxed">
                Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 mb-16">
              <div>
                <label htmlFor="name" className="block text-sm font-bold mb-3 uppercase tracking-wider">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-accent transition text-base"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-bold mb-3 uppercase tracking-wider">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-accent transition text-base"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="company" className="block text-sm font-bold mb-3 uppercase tracking-wider">
                  Company
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-accent transition text-base"
                  placeholder="Your company"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold mb-3 uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-accent transition resize-none text-base"
                  placeholder="Tell us about your project..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-accent text-background rounded-lg font-bold text-lg hover:bg-accent/90 transition"
              >
                Send Message
              </button>
            </form>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 text-center hover:border-accent/50 transition">
                <div className="text-4xl mb-4">✉</div>
                <h3 className="font-bold text-lg mb-2">Email</h3>
                <p className="text-muted">contact@voltsai.com</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 text-center hover:border-accent/50 transition">
                <div className="text-4xl mb-4">📱</div>
                <h3 className="font-bold text-lg mb-2">Phone</h3>
                <p className="text-muted">+1 (555) 123-4567</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 text-center hover:border-accent/50 transition">
                <div className="text-4xl mb-4">📍</div>
                <h3 className="font-bold text-lg mb-2">Location</h3>
                <p className="text-muted">San Francisco, CA</p>
              </div>
            </div>
          </div>
        </section>
      </ScrollBackground>

      <Footer />
    </main>
  )
}
