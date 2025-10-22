"use client"

import DigitalGrain from "./digital-grain"

export default function Hero() {
  return (
    <section
      id="home"
      className="pt-40 pb-24 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      <DigitalGrain />

      <div className="max-w-4xl mx-auto text-center relative z-20">
        <div className="mb-8 inline-block">
          <span className="text-indigo-400 text-sm font-semibold tracking-widest uppercase bg-indigo-500/10 px-4 py-2 rounded-full">
            Welcome to Volts AI
          </span>
        </div>
        <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold mb-8 text-balance leading-tight text-gray-50">
          AI-Powered Solutions for Modern Business
        </h1>
        <p className="text-xl sm:text-2xl text-gray-300 text-balance max-w-3xl mx-auto mb-12 leading-relaxed font-light">
          Transform your brand with hyper-realistic virtual influencers and integrated healthcare solutions powered by
          cutting-edge AI technology.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <button
            onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-4 bg-indigo-600 text-white rounded-full font-semibold hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg relative z-30"
          >
            Explore Services
          </button>
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-4 border-2 border-indigo-500 text-indigo-400 rounded-full font-semibold hover:bg-indigo-500/10 transition-all duration-300 relative z-30"
          >
            Get Started
          </button>
        </div>
      </div>
    </section>
  )
}
