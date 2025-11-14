"use client"

import { useState } from "react"
import MealCard from "./meal-card"

const initialMeals = [
  {
    id: 1,
    name: "Bow Lasagna",
    restaurant: "Franny's",
    restaurantLogo: "F",
    price: "$2.99",
    rating: 4.6,
    image: "/bowl-of-lasagna-with-melted-cheese.jpg",
    status: "Closed" as const,
  },
  {
    id: 2,
    name: "Mixed Avocado Smash",
    restaurant: "Pizza Pino",
    restaurantLogo: "P",
    price: "$5.99",
    rating: 4.0,
    image: "/avocado-toast.png",
    status: "Closed" as const,
  },
  {
    id: 3,
    name: "Pancake",
    restaurant: "Donuts",
    restaurantLogo: "D",
    price: "$3.99",
    rating: 5,
    image: "/stack-of-fluffy-pancakes-with-syrup.jpg",
    status: "Open" as const,
  },
  {
    id: 4,
    name: "Cupcake",
    restaurant: "Subway",
    restaurantLogo: "S",
    price: "$1.99",
    rating: 5,
    image: "/pink-frosted-cupcake.jpg",
    status: "Open" as const,
  },
  {
    id: 5,
    name: "Creamy Steak",
    restaurant: "Ruby Tuesday",
    restaurantLogo: "R",
    price: "$12.99",
    rating: 4.5,
    image: "/grilled-steak-with-asparagus.jpg",
    status: "Open" as const,
  },
  {
    id: 6,
    name: "Stake with Potatos",
    restaurant: "KFC",
    restaurantLogo: "K",
    price: "$15.99",
    rating: 5,
    image: "/juicy-steak-with-roasted-potatoes.jpg",
    status: "Open" as const,
  },
  {
    id: 7,
    name: "Indian Spicy Soup",
    restaurant: "Taj Mahal",
    restaurantLogo: "T",
    price: "$9.99",
    rating: 4.5,
    image: "/orange-indian-curry-soup-in-bowl.jpg",
    status: "Open" as const,
  },
  {
    id: 8,
    name: "Stake Omlet",
    restaurant: "Taco Bell",
    restaurantLogo: "TB",
    price: "$11.99",
    rating: 4.9,
    image: "/steak-and-egg-omelet.jpg",
    status: "Open" as const,
  },
]

export default function MenuGrid() {
  const [meals, setMeals] = useState(initialMeals)

  const handleDelete = (id: number) => {
    setMeals(meals.filter((meal) => meal.id !== id))
  }

  const handleEdit = (id: number) => {
    console.log("Edit meal:", id)
  }

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Featured Meals</h2>
        </div>

        {/* Meal Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {meals.map((meal) => (
            <MealCard key={meal.id} {...meal} onEdit={handleEdit} onDelete={handleDelete} />
          ))}
        </div>

        {/* Load More Button */}
        <div className="flex justify-center">
          <button className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold hover:opacity-90 transition flex items-center gap-2">
            Load more <span>→</span>
          </button>
        </div>
      </div>
    </section>
  )
}
