"use client"

import { ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function ShopHeader() {
  return (
    <header className="border-b border-border">
      {/* Top announcement bar */}
      <div className="bg-foreground text-background py-2 text-center text-sm">
        <p>Come shop with us in Brooklyn, New York. Book your appointment today by following the link →</p>
      </div>

      {/* Main navigation */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <nav className="flex items-center gap-8">
            <Button variant="ghost" className="text-sm font-normal">
              HOME
            </Button>
            <Button variant="ghost" className="text-sm font-normal">
              SHOP
            </Button>
            <Button variant="ghost" className="text-sm font-normal">
              SIGN IN
            </Button>
          </nav>

          <div className="absolute left-1/2 -translate-x-1/2">
            <h1 className="text-xl font-light tracking-wider">
              THE U LABEL
              <span className="block text-xs text-center mt-0.5">VIETNAM</span>
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="text-sm font-normal">
              CHAT
            </Button>
            <div className="relative">
              <Input type="search" placeholder="SEARCH" className="w-48 pr-10 border-foreground/20" />
              <Button variant="ghost" size="icon" className="absolute right-0 top-0 h-full">
                <span className="text-xs">ENTER</span>
              </Button>
            </div>
            <Button variant="ghost" size="sm" className="flex items-center gap-1">
              <ShoppingBag className="h-4 w-4" />
              <span className="text-sm">BAG, 00</span>
            </Button>
          </div>
        </div>

        {/* Filter bar */}
        <div className="py-4 border-t border-border">
          <div className="flex items-center gap-2">
            <span className="text-sm">SIZE:</span>
            <Select defaultValue="all">
              <SelectTrigger className="w-32 h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">ALL</SelectItem>
                <SelectItem value="xs">XS</SelectItem>
                <SelectItem value="s">S</SelectItem>
                <SelectItem value="m">M</SelectItem>
                <SelectItem value="l">L</SelectItem>
                <SelectItem value="xl">XL</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </header>
  )
}
