"use client"

import { Search } from "lucide-react"
import { useState } from "react"

export default function Hero() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("delivery")

  return (
    <section className="bg-primary py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground text-balance leading-tight">
              Are you starving?
            </h1>
            <p className="text-lg text-primary-foreground/90">
              Within a few clicks, find meals that are accessible near you
            </p>

            {/* Search Box */}
            <div className="bg-background rounded-2xl p-6 space-y-4">
              {/* Tabs */}
              <div className="flex gap-4 border-b border-border pb-4">
                <button
                  onClick={() => setActiveTab("delivery")}
                  className={`flex items-center gap-2 font-semibold transition ${
                    activeTab === "delivery"
                      ? "text-secondary border-b-2 border-secondary pb-2"
                      : "text-muted-foreground"
                  }`}
                >
                  <span>🛵</span> Delivery
                </button>
                <button
                  onClick={() => setActiveTab("pickup")}
                  className={`flex items-center gap-2 font-semibold transition ${
                    activeTab === "pickup" ? "text-secondary border-b-2 border-secondary pb-2" : "text-muted-foreground"
                  }`}
                >
                  <span>📦</span> Pickup
                </button>
              </div>

              {/* Search Input */}
              <input
                type="text"
                placeholder="What do you like to eat today?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />

              {/* Search Button */}
              <button className="w-full bg-secondary text-primary-foreground px-4 py-3 rounded-lg font-semibold hover:opacity-90 transition flex items-center justify-center gap-2">
                <Search size={20} />
                Find Meal
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="hidden md:flex justify-center">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/cheeseburger-food.jpg"
              alt="Delicious food"
              className="w-full max-w-sm rounded-2xl shadow-lg object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
