"use client"

import { useState } from "react"
import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import MenuGrid from "@/components/menu-grid"
import Footer from "@/components/footer"
import AddMealModal from "@/components/add-meal-modal"

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleAddMeal = (mealData: any) => {
    console.log("New meal added:", mealData)
    // Here you would typically send this to a server/database
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar onAddMealClick={() => setIsModalOpen(true)} />
      <Hero />
      <MenuGrid />
      <Footer />
      <AddMealModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSubmit={handleAddMeal} />
    </main>
  )
}
