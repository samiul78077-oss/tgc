"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/explore", label: "Explore" },
  { href: "/businesses", label: "Businesses" },
  { href: "/food", label: "Food" },
  { href: "/services", label: "Services" },
  { href: "/events", label: "Events" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // Transparent over hero on home when not scrolled
  const isHome = pathname === "/";
  const transparent = isHome && !scrolled && !open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        transparent
          ? "bg-transparent py-4"
          : "bg-white/85 py-3 shadow-[0_1px_0_rgba(15,23,42,0.06)] backdrop-blur-xl",
      )}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo light={transparent} />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                transparent
                  ? isActive(link.href)
                    ? "text-white"
                    : "text-slate-200 hover:text-white hover:bg-white/10"
                  : isActive(link.href)
                    ? "text-primary"
                    : "text-slate-600 hover:text-primary hover:bg-slate-100",
              )}
            >
              {link.label}
              {isActive(link.href) && (
                <span
                  className={cn(
                    "absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full",
                    transparent ? "bg-accent" : "bg-secondary",
                  )}
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button
            asChild
            variant={transparent ? "outline" : "outline-dark"}
            size="sm"
            className={cn(!transparent && "border-slate-200")}
          >
            <Link href="/contact">List a place</Link>
          </Button>
          <Button asChild variant="secondary" size="sm">
            <Link href="/explore">
              Explore <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <button
          type="button"
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors lg:hidden",
            transparent
              ? "text-white hover:bg-white/10"
              : "text-primary hover:bg-slate-100",
          )}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-nav"
        className={cn(
          "overflow-hidden border-t transition-all duration-300 lg:hidden",
          open
            ? "max-h-[32rem] border-slate-100 bg-white/95 backdrop-blur-xl"
            : "max-h-0 border-transparent",
        )}
      >
        <nav className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6" aria-label="Mobile">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                isActive(link.href)
                  ? "bg-blue-50 text-secondary"
                  : "text-slate-700 hover:bg-slate-50",
              )}
            >
              {link.label}
              {isActive(link.href) && (
                <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
              )}
            </Link>
          ))}
          <div className="flex gap-3 pt-3">
            <Button asChild variant="outline-dark" className="flex-1">
              <Link href="/contact">List a place</Link>
            </Button>
            <Button asChild variant="secondary" className="flex-1">
              <Link href="/explore">Explore</Link>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
