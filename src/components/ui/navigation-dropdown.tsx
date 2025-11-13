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
          "mt-2 w-48 bg-background text-foreground border border-border rounded-none shadow-md",
          contentClassName,
        )}
      >
        {items.map((item) => (
          <DropdownMenuItem key={item.href} asChild>
            <Link
              href={item.href}
              className={cn(
                "block w-full text-left text-xs uppercase tracking-widest py-1.5 hover:bg-muted/40",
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
