"use client";

import * as React from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { cn } from "@/lib/utils.ts";

interface NavDropdownItem {
  label: string;
  href: string;
  className?: string;
}

interface NavDropdownProps {
  label: string;
  items: NavDropdownItem[];
  triggerClassName?: string;
  contentClassName?: string;
  itemClassName?: string;
}

export function NavigationDropdown({
                                     label,
                                     items,
                                     triggerClassName,
                                     contentClassName,
                                     itemClassName,
                                   }: NavDropdownProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger
        className={cn(
          triggerClassName,
          "cursor-pointer flex items-center gap-2 text-xs uppercase",
        )}
      >
        {label} {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="start"
        className={cn(
          "-mt-1 ml-2 p-0 border-none bg-background/80 text-foreground rounded-none",
          contentClassName,
        )}
      >
        {items.map((item) => (
          <DropdownMenuItem
            className="cursor-pointer px-1 py-0.5 focus:bg-muted-foreground focus:text-background hover:text-foreground/80"
            key={item.label}
            asChild
          >
            <Link
              href={item.href}
              className={cn(
                "hover:text-white hover:bg-black block w-full text-left text-xs uppercase tracking-tight ",
                itemClassName,
                item.className,
              )}
            >
              {item.label}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
