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
          "flex items-center gap-1 text-xs uppercase py-3 ",
          triggerClassName,
        )}
      >
        {label} {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="start"
        className={cn(
          "-mt-1 p-0 border-none bg-background text-foreground rounded-none shadow-md",
          contentClassName,
        )}
      >
        {items.map((item) => (
          <DropdownMenuItem
            className="px-0 py-[1px] focus:bg-muted-foreground focus:text-background hover:text-background hover:bg-muted-foreground"
            key={item.label} asChild
          >
            <Link
              href={item.href}
              className={cn(
                "hover:text-white hover:bg-black block w-full text-left text-[12px] uppercase tracking-tight ",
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
