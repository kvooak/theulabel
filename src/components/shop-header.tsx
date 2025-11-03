"use client"

import { ShoppingBag, Menu } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetHeader, SheetTrigger } from "@/components/ui/sheet"
import Link from "next/link"
import { cn } from "@/lib/utils"

export function ShopHeader() {
  const navItems = ["HOME", "SHOP", "NEW ARRIVALS"]

  return (
    <header>
      {/* Top announcement bars */}
      <div className="w-full bg-background text-foreground py-[10.5px] text-center text-xs italic">
        <p>New Drop coming soon.</p>
      </div>
      <div className="w-full bg-foreground text-background py-[10.5px] text-center text-xs italic">
        <p>Chat with us by following the link →</p>
      </div>

      {/* Main navigation */}
      <div className="container mx-auto">
        <div className="flex items-center justify-between py-4 relative">
          {/* Left: Navigation or Menu */}
          <div className="flex items-center">
            {/* Desktop navigation */}
            <NavigationMenu className="hidden md:block">
              <NavigationMenuList className="justify-between">
                {navItems.map((label) => (
                  <NavigationMenuItem className="flex-1 text-center" key={label}>
                    <NavigationMenuLink asChild>
                      <Link
                        href="#"
                        className={cn(
                          buttonVariants({ variant: "link" }),
                          "px-4 text-xs w-full justify-center"
                        )}
                      >
                        {label}
                      </Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>

            {/* Mobile menu */}
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="flex items-center gap-1 text-xs">
                    <Menu className="h-4 w-4" />
                    MENU
                  </Button>
                </SheetTrigger>

                {/* ✅ Custom slide panel (full width, below header, transparent overlay) */}
                <SheetContent
                  side="left"
                  className={cn(
                    "w-full border-none shadow-none p-6",
                    "mt-[calc(var(--header-height,140px))]", // leave header visible
                    "h-[calc(100vh-var(--header-height,140px))]",
                    "animate-slide-in-left data-[state=closed]:animate-slide-out-left",
                    "duration-[150ms]",
                    "bg-background" // solid background for the panel itself
                  )}
                  // hide overlay mask
                  style={{
                    '--radix-overlay-background': 'transparent',
                  } as React.CSSProperties}
                >
                  <SheetHeader className="mb-6">
                    <h2 className="text-sm font-medium tracking-wider">THE U LABEL</h2>
                    <span className="text-xs text-muted-foreground">VIETNAM</span>
                  </SheetHeader>
                  <nav className="mt-6 flex flex-col gap-4">
                    {navItems.map((label) => (
                      <Link
                        key={label}
                        href="#"
                        className={cn(
                          buttonVariants({ variant: "link" }),
                          "text-base justify-start px-0"
                        )}
                      >
                        {label}
                      </Link>
                    ))}
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>

          {/* Center: Brand */}
          <div className="absolute left-1/2 -translate-x-1/2 text-center">
            <h1 className="text-xl font-light tracking-wider">
              THE U LABEL
              <span className="block text-xs text-center mt-0.5">VIETNAM</span>
            </h1>
          </div>

          {/* Right: Search + Bag */}
          <div className="flex items-center gap-4 md:gap-8">
            <Button variant="outline" size="sm" className="flex items-center gap-1">
              <ShoppingBag className="h-4 w-4" />
              <span className="text-xs">BAG 00</span>
            </Button>

            <div className="relative hidden sm:flex w-52 md:w-68">
              <Input
                id="search-input"
                type="search"
                placeholder=" "
                className="peer w-full h-10 md:h-12 rounded-3xl bg-background text-foreground text-sm border border-black pl-4 pr-[5rem] outline-none appearance-none transition-[box-shadow] duration-[var(--duration-short)] ease-in-out [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
              />
              <label
                htmlFor="search-input"
                className="absolute left-4 text-xs text-foreground pointer-events-none transition-all duration-200 ease-in-out top-1/2 -translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-[2px]"
              >
                SEARCH
              </label>
              <Button
                type="submit"
                variant="link"
                aria-label="Search"
                className="absolute right-1 top-[4px] flex items-center justify-start text-xs"
              >
                ENTER →
              </Button>
            </div>
          </div>
        </div>

        {/* Filter bar */}
        <div className="py-6 md:py-8">
          <div className="flex items-center ml-4 gap-5">
            <span className="text-xs">SIZE:</span>
            <Select defaultValue="all">
              <SelectTrigger className="data-[size=default]:h-5 w-[68px] gap-4 border-black text-xs px-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem className="text-xs" value="all">
                  ALL
                </SelectItem>
                <SelectItem className="text-xs" value="os">
                  OS
                </SelectItem>
                <SelectItem className="text-xs" value="s">
                  S
                </SelectItem>
                <SelectItem className="text-xs" value="m">
                  M
                </SelectItem>
                <SelectItem className="text-xs" value="l">
                  L
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </header>
  )
}
