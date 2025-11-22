"use client";

import { ShoppingBag, Menu } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import { useCart } from "@/lib/card-context.tsx";
import useItemCount from "@/components/hooks/use-item-count.tsx";
import { useEffect, useState } from "react";
import useMobile from "@/components/hooks/use-mobile.tsx";

export function ShopHeader() {
  const navItems = ["HOME", "SHOP", "NEW ARRIVALS"];
  const { items } = useCart();
  const itemCount = useItemCount(items);

  const [hideAnnouncement, setHideAnnouncement] = useState(false);
  const [hideNav, setHideNav] = useState(false);

  const [isMobile] = useMobile();
  const [lastY, setLastY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const scrollingDown = currentY > lastY;
      const scrollingUp = currentY < lastY;

      // Stage 2 threshold (main nav)
      if (isMobile) {
        if (scrollingDown && currentY > 20) setHideAnnouncement(true);
        if (scrollingUp && currentY < 20) setHideAnnouncement(false);

        if (scrollingDown && currentY > 58) setHideNav(true);
        if (scrollingUp && currentY < 58) setHideNav(false);
      } else {
        if (scrollingDown && currentY > 20) setHideAnnouncement(true);
        if (scrollingUp && currentY < 20) setHideAnnouncement(false);

        if (scrollingDown && currentY > 112) setHideNav(true);
        if (scrollingUp && currentY < 112) setHideNav(false);
      }

      setLastY(currentY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastY, isMobile]);

  return (
    <header className="sticky top-0 z-50">
      {/* Top announcement bars */}
      {/*<div className="font-good-sans w-full bg-background text-foreground py-[10.5px] text-center text-xs italic">*/}
      {/*  <p>New Drop coming soon.</p>*/}
      {/*</div>*/}
      <div className={cn(
        "font-good-sans w-full bg-foreground tracking-wider text-background py-[10.5px] text-center text-xs italic duration-200",
        hideAnnouncement ? "-translate-y-full" : "translate-y-0",
      )}>
        <p>New collection coming 01.02.2026</p>
        {/*→*/}
      </div>

      {/* Main navigation */}
      <div
        className={cn(
          "font-good-sans sticky top-0 container mx-auto",
          hideAnnouncement ? "-translate-y-[37px]" : "translate-y-0",
          hideNav ? "-translate-y-[300%]" : "",
          isMobile ? "duration-200" : "duration-300"
        )}
      >
        <div className="flex items-center justify-between my-4 relative">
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
                            triggerClassName={buttonVariants({ variant: "link" })}
                            contentClassName="font-good-sans shadow-none w-[133px]"
                            label={label}
                            items={[
                              { label: "VIEW ALL", href: "#" },
                              { label: "TOPS", href: "#" },
                              { label: "BOTTOMS", href: "#" },
                            ]}
                          />
                        ) : (
                          <Link
                            href="/"
                            className={cn(
                              buttonVariants({ variant: "link" }),
                              "text-xs w-full justify-center",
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
                  <Button variant="outline" size="sm"
                          className="bg-transparent border-none flex items-center gap-1 text-xs">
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
                  autoFocus={false}
                  onOpenAutoFocus={(e) => e.preventDefault()}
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
                        href="/"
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
            <Link href="/">
              <Image
                className="text-foreground object-cover"
                src="/logo.svg"
                alt="The U Label Vietnam"
                width={250}
                height={250}
              />
            </Link>
          </div>

          {/* Right: Bag + Search (search is hidden on mobile) */}
          <div className="flex items-center gap-1 lg:gap-6">
            <Link
              href="/cart"
              className={cn(
                buttonVariants({ variant: "link" }),
                "text-balance justify-start px-0",
              )}
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="text-xs">BAG {itemCount.toString().padStart(2, "0")}</span>
            </Link>

            <div className="relative hidden md:flex md:w-50 lg:w-80">
              <Input
                id="search-input"
                type="search"
                placeholder=" "
                className="peer w-full h-10 md:h-13 rounded-4xl bg-transparent text-foreground text-sm border border-black pl-4 pr-[2rem] lg:pr-[5rem] outline-none appearance-none transition-[box-shadow] duration-[var(--duration-short)] ease-in-out [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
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
      </div>
    </header>
  );
}
