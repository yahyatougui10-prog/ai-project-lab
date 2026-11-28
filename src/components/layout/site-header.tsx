"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FlaskConical, Menu } from "lucide-react";
import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/create", label: "Create" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/dashboard") {
      return pathname.startsWith("/dashboard") || pathname.startsWith("/projects");
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="relative z-[100] h-20">
      <div className="navbar flex h-16 items-center justify-between gap-4 px-4 sm:px-5">
        <span className="blue-hairline pointer-events-none absolute inset-x-6 top-0 h-px" aria-hidden />

        <Link
          href="/"
          className="group flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[#00CFFF]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <span className="blue-glow relative flex size-9 items-center justify-center rounded-xl accent-gradient text-white ring-1 ring-inset ring-white/30 transition-transform duration-300 group-hover:scale-[1.06]">
            <FlaskConical className="size-[18px]" aria-hidden />
            <span className="absolute inset-0 rounded-xl bg-gradient-to-t from-transparent to-white/20" aria-hidden />
            <span className="absolute -right-0.5 -top-0.5 size-1.5 rounded-full bg-[#F4F8FF]/80 ring-2 ring-[#071426]/60" aria-hidden />
          </span>
          <span className="font-heading text-sm font-semibold tracking-tight text-[#F1F6FF] sm:text-base">
            AI Project Lab
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Main navigation"
        >
          {NAV.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "nav-link rounded-lg px-3 py-1.5 text-sm font-bold outline-none focus-visible:ring-2 focus-visible:ring-[#00D5FF]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  active && "nav-link--active"
                )}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/create"
            className={cn(
              buttonVariants({ size: "sm" }),
              "blue-glow hidden px-3 sm:inline-flex"
            )}
          >
            Create your project
          </Link>
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            className="md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <Menu className="size-4" />
          </Button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="glass-navbar absolute left-1/2 top-[82px] z-[100] w-[min(90%,1350px)] -translate-x-1/2 px-3 py-3 md:hidden"
          aria-label="Mobile navigation"
        >
          <ul className="flex flex-col gap-1">
            {NAV.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "block rounded-xl border px-3 py-2.5 text-sm font-bold transition-all outline-none focus-visible:ring-2 focus-visible:ring-[#00D5FF]/50",
                      active
                        ? "border-[#1677FF]/35 bg-[#1677FF]/12 text-[#F1F6FF] shadow-[0_0_22px_-10px_rgba(0,207,255,0.9)]"
                        : "border-transparent text-[#D0E2F5] hover:border-[#1677FF]/20 hover:bg-white/[0.06] hover:text-[#F1F6FF]"
                    )}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
