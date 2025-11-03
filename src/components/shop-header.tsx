"use client"

import { ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "./ui/navigation-menu";
import Link from "next/link";

export function ShopHeader() {
  return (
    <header>
      {/* Top announcement bar */}
      <div className="bg-background text-foreground py-[10.5px] text-center text-xs italic">
        <p>New Drop coming soon.</p>
      </div>
      <div className="bg-foreground text-background py-[10.5px] text-center text-xs italic">
        <p>Come shop with us in HCMC, Vietnam. Book your appointment today by following the link →</p>
      </div>

      {/* Main navigation */}
      <div className="container mx-auto">
        <div className="flex items-center justify-between py-4">
          <NavigationMenu>
            <NavigationMenuList className="gap-25">
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="#" className="py-2 text-xs font-medium">
                    HOME
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="#" className="py-2 text-xs font-medium">
                    SHOP
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="#" className="py-2 text-xs font-medium">
                    NEW ARRIVALS
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
          {/*<nav className="flex items-center gap-8">*/}
          {/*  <Button variant="ghost" className="text-sm font-normal">*/}
          {/*    HOME*/}
          {/*  </Button>*/}
          {/*  <Button variant="ghost" className="text-sm font-normal">*/}
          {/*    SHOP*/}
          {/*  </Button>*/}
          {/*  <Button variant="ghost" className="text-sm font-normal">*/}
          {/*    SIGN IN*/}
          {/*  </Button>*/}
          {/*</nav>*/}

          <div className="absolute left-1/2 -translate-x-1/2">
            <h1 className="text-xl font-light tracking-wider">
              THE U LABEL
              <span className="block text-xs text-center mt-0.5">VIETNAM</span>
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="flex items-center gap-1">
              <ShoppingBag className="h-4 w-4"/>
              <span className="text-xs">BAG 00</span>
            </Button>
            <div className="relative">
              <Input type="search" placeholder="SEARCH" className="w-48 pr-10 border-foreground/20"/>
              <Button variant="ghost" size="icon" className="absolute right-0 top-0 h-full">
                <span className="text-xs">ENTER</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Filter bar */}
        <div className="py-8">
          <div className="flex items-center gap-5">
            <span className="text-sm">SIZE:</span>
            <Select defaultValue="all">
              <SelectTrigger className="data-[size=default]:h-5 gap-4 border-black text-xs px-1">
                <SelectValue/>
              </SelectTrigger>
              <SelectContent>
                <SelectItem className="text-xs" value="all">ALL</SelectItem>
                <SelectItem className="text-xs" value="one-size">ONE-SIZE</SelectItem>
                <SelectItem className="text-xs" value="s">S</SelectItem>
                <SelectItem className="text-xs" value="m">M</SelectItem>
                <SelectItem className="text-xs" value="l">L</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </header>
  )
}
