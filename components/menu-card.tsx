"use client"

import { Check } from "lucide-react"

interface MenuItem {
  id: number
  name: string
  description: string
  price: string
  image: string
}

interface MenuCardProps {
  item: MenuItem
  isAdded: boolean
  onAdd: () => void
}

export default function MenuCard({ item, isAdded, onAdd }: MenuCardProps) {
  return (
    <div className="bg-card rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer border border-border">
      {/* Image */}
      <div className="w-full h-48 overflow-hidden bg-muted">
        <img
          src={item.image || "/placeholder.svg"}
          alt={item.name}
          className="w-full h-full object-cover hover:scale-105 transition duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <h3 className="font-bold text-lg text-card-foreground">{item.name}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <span className="text-xl font-bold text-primary">{item.price}</span>
          <button
            onClick={onAdd}
            className={`px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2 ${
              isAdded ? "bg-primary/20 text-primary" : "bg-primary text-primary-foreground hover:opacity-90"
            }`}
          >
            {isAdded ? (
              <>
                <Check size={18} />
                <span className="text-sm">Added</span>
              </>
            ) : (
              "Add"
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
