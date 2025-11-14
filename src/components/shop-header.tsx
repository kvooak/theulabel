"use client";

import { ShoppingBag, Menu } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { NavigationDropdown } from "@/components/ui/navigation-dropdown.tsx";

export function ShopHeader() {
  const navItems = ["HOME", "SHOP", "NEW ARRIVALS"];

  return (
    <header>
      {/* Top announcement bars */}
      <div className="font-good-sans w-full bg-background text-foreground py-[10.5px] text-center text-xs italic">
        <p>New Drop coming soon.</p>
      </div>
      <div className="font-good-sans w-full bg-foreground text-background py-[10.5px] text-center text-xs italic">
        <p>Chat with us by following the link →</p>
      </div>

      {/* Main navigation */}
      <div className="font-good-sans container mx-auto">
        <div className="flex items-center justify-between py-4 relative">
          {/* Left: Navigation or Menu */}
          <div className="flex items-center">
            {/* Desktop navigation */}
            <NavigationMenu className="hidden md:block">
              <NavigationMenuList className="gap-1 lg:gap-15 justify-between">
                {navItems.map((label) => (
                  <NavigationMenuItem className="flex-1 text-center" key={label}>
                    <NavigationMenuLink asChild>
                      {
                        label === "SHOP" ? (
                          <NavigationDropdown
                            contentClassName="shadow-none border-none bg-[color-mix(in srgb, var(--bg-background) 80%, transparent)] w-[133px]"
                            label={label}
                            items={[
                              { label: "VIEW ALL", href: "#" },
                              { label: "TOPS", href: "#" },
                              { label: "BOTTOMS", href: "#" },
                            ]}
                          />
                        ) : (
                          <Link
                            href="#"
                            className={cn(
                              buttonVariants({ variant: "link" }),
                              "px-4 text-xs w-full justify-center",
                            )}
                          >
                            {label}
                          </Link>
                        )
                      }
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

                {/* ✅ Custom mobile sheet: full width, transparent overlay, search at top */}
                <SheetContent
                  side="left"
                  className={cn(
                    "w-full border-none shadow-none px-8 py-4",
                    "mt-[calc(var(--header-height,140px))]",
                    "h-[calc(100vh-var(--header-height,140px))]",
                    "animate-slide-in-left data-[state=closed]:animate-slide-out-left",
                    "bg-background",
                  )}
                >
                  <VisuallyHidden>
                    <SheetTitle>
                      Mobile Menu
                    </SheetTitle>
                  </VisuallyHidden>

                  {/* Search bar inside the sheet */}
                  <div className="relative pt-0 mt-0 mb-12">
                    <Input
                      id="mobile-search"
                      type="search"
                      placeholder=" "
                      className="peer w-full h-12 rounded-4xl bg-background text-foreground text-sm border border-black pl-4 pr-[5rem] outline-none appearance-none transition-[box-shadow] duration-[var(--duration-short)] ease-in-out [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
                    />
                    <label
                      htmlFor="mobile-search"
                      className="absolute left-5 text-[10px] text-foreground pointer-events-none transition-all duration-200 ease-in-out top-1/2 -translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-[10px]"
                    >
                      SEARCH
                    </label>
                    <Button
                      type="submit"
                      variant="link"
                      aria-label="Search"
                      className="absolute right-1 top-[6px] flex items-center justify-start text-[10px]"
                    >
                      ENTER →
                    </Button>
                  </div>

                  {/* Nav items */}
                  <nav className="flex flex-col gap-3">
                    {navItems.map((label) => (
                      <Link
                        key={label}
                        href="#"
                        className={cn(
                          buttonVariants({ variant: "link" }),
                          "text-4xl font-bold text-balance justify-start px-0",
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
          <div className="absolute left-1/2 -translate-x-1/2 text-center pt-3">
            <Image
              className="text-foreground"
              src="/logo.svg"
              alt="The U Label Vietnam"
              width={300}
              height={300}
              priority
            />
          </div>

          {/* Right: Bag + Search (search is hidden on mobile) */}
          <div className="flex items-center gap-1 lg:gap-8 lg:pr-18">
            <Button variant="outline" size="sm" className="relative flex items-center gap-1">
              <ShoppingBag className="h-4 w-4" />
              <span className="text-xs">BAG 00</span>
            </Button>

            <div className="relative hidden md:flex md:w-50 lg:w-80">
              <Input
                id="search-input"
                type="search"
                placeholder=" "
                className="peer w-full h-10 md:h-13 rounded-4xl bg-background text-foreground text-sm border border-black pl-4 pr-[2rem] lg:pr-[5rem] outline-none appearance-none transition-[box-shadow] duration-[var(--duration-short)] ease-in-out [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
              />
              <label
                htmlFor="search-input"
                className="absolute left-5 text-xs text-foreground pointer-events-none transition-all duration-200 ease-in-out top-1/2 -translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-[10px]"
              >
                SEARCH
              </label>
              <Button
                type="submit"
                variant="link"
                aria-label="Search"
                className="absolute right-1 top-[7px] flex items-center justify-start text-xs"
              >
                <span className="hidden lg:block">ENTER</span>
                <span>→</span>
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
  );
}
