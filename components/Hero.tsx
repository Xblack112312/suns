'use client'
import { ArrowRight } from "lucide-react"
import Image from "next/image"

export default function HeroSection() {
  const stats = [
    { number: "10K+", label: "Unique Styles" },
    { number: "5K+", label: "Collections" },
    { number: "15K+", label: "Happy Customers" },
  ]

  return (
    <section className="relative flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-20 px-6 lg:px-20 py-9 bg-gradient-to-b from-white to-gray-50">
      {/* Left Column - Text */}
      <div className="flex flex-col items-start max-w-xl space-y-8">
        {/* Headline */}
        <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-tight text-gray-900 tracking-tight">
          Redefine your <span className="text-black">style</span>, embrace your <span className="text-gray-700">confidence</span>.
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-gray-600 font-sans max-w-md leading-relaxed">
          Discover curated fashion that blends modern design with timeless elegance. Stand out, be bold, and own your presence.
        </p>

        {/* CTA */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-black text-white text-sm font-semibold cursor-pointer shadow-md hover:scale-105 active:scale-95 transition-transform">
            Shop Now <ArrowRight size={20} />
          </button>
          <button className="px-6 py-3 border border-gray-900 rounded-full text-sm font-medium cursor-pointer transition">
            Explore Collection
          </button>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-10 pt-10">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-start">
              <h3 className="text-4xl sm:text-5xl font-serif text-black">{stat.number}</h3>
              <span className="text-gray-700 font-sans font-medium">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column - Image */}
      <div className="flex-shrink-0 relative w-full max-w-md lg:max-w-lg">
        <Image
          src="/images/model.png"
          alt="Fashion model showcasing new arrivals"
          width={520}
          height={600}
          priority
          className="relative z-10 rounded-2xl object-cover "
        />
      </div>
    </section>
  )
}
