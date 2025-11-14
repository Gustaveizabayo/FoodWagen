"use client"

import { MoreVertical, Star, Edit, Trash2 } from "lucide-react"
import { useState } from "react"

interface MealCardProps {
  id: number
  name: string
  restaurant: string
  restaurantLogo: string
  price: string
  rating: number
  image: string
  status: "Open" | "Closed"
  onEdit?: (id: number) => void
  onDelete?: (id: number) => void
}

export default function MealCard({
  id,
  name,
  restaurant,
  restaurantLogo,
  price,
  rating,
  image,
  status,
  onEdit,
  onDelete,
}: MealCardProps) {
  const [showMenu, setShowMenu] = useState(false)

  const statusColor = status === "Open" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"
  const isOpen = status === "Open"

  return (
    <div className="bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer border border-border">
      {/* Image Container with Price Tag */}
      <div className="relative w-full h-48 overflow-hidden bg-muted">
        <img
          src={image || "/placeholder.svg"}
          alt={name}
          className="w-full h-full object-cover hover:scale-105 transition duration-300"
        />
        <div className="absolute top-3 left-3 bg-secondary text-primary-foreground rounded-lg px-3 py-1 flex items-center gap-1 font-semibold">
          <span>❤️</span> {price}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Restaurant Logo and Name Row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
              {restaurantLogo}
            </div>
            <div>
              <h4 className="font-semibold text-foreground text-sm">{restaurant}</h4>
            </div>
          </div>
          <div className="relative">
            <button onClick={() => setShowMenu(!showMenu)} className="p-1 hover:bg-muted rounded transition">
              <MoreVertical size={18} className="text-muted-foreground" />
            </button>
            {showMenu && (
              <div className="absolute right-0 top-full mt-1 bg-card border border-border rounded-lg shadow-lg z-50">
                {onEdit && (
                  <button
                    onClick={() => {
                      onEdit(id)
                      setShowMenu(false)
                    }}
                    className="w-full px-4 py-2 text-left text-foreground hover:bg-muted flex items-center gap-2 text-sm"
                  >
                    <Edit size={16} /> Edit
                  </button>
                )}
                {onDelete && (
                  <button
                    onClick={() => {
                      onDelete(id)
                      setShowMenu(false)
                    }}
                    className="w-full px-4 py-2 text-left text-destructive hover:bg-muted flex items-center gap-2 text-sm"
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Meal Name */}
        <h3 className="font-bold text-lg text-foreground">{name}</h3>

        {/* Rating and Status Row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star size={16} className="text-primary fill-primary" />
            <span className="font-semibold text-foreground">{rating}</span>
          </div>
        </div>

        {/* Status Badge */}
        <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${statusColor}`}>{status}</div>
      </div>
    </div>
  )
}
