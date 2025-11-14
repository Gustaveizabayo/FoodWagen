"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

interface NavbarProps {
  onAddMealClick: () => void
}

export default function Navbar({ onAddMealClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-40 bg-background border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-primary">🍔</span>
            <span className="font-bold text-xl text-primary">FoodWagen</span>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-foreground">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <button
              onClick={onAddMealClick}
              className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition"
            >
              Add Meal
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <button
              onClick={() => {
                onAddMealClick()
                setIsOpen(false)
              }}
              className="w-full bg-primary text-primary-foreground px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition mt-2"
            >
              Add Meal
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
