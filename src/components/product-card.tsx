'use client';

import Image from "next/image"
import { useState } from "react"

interface Product {
  id: number
  name: string
  price: number
  image: string
  badge: string | null
}

export function ProductCard({ product }: { product: Product }) {
  const [_isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="bg-background relative group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="aspect-[3/4] relative overflow-hidden">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <div className="absolute top-4 right-4 bg-background/90 px-3 py-1 text-xs tracking-wider">
            {product.badge}
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-sm font-light mb-1">{product.name}</h3>
        <p className="text-sm text-muted-foreground">${product.price}</p>
      </div>
    </div>
  )
}
