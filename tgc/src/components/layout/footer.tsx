import Link from "next/link";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
} from "lucide-react";
import { Container } from "@/components/shared/container";
import { Logo } from "./logo";

const exploreLinks = [
  { label: "Destinations", href: "/explore" },
  { label: "Businesses", href: "/businesses" },
  { label: "Food & Dining", href: "/food" },
  { label: "Events", href: "/events" },
  { label: "Local Services", href: "/services" },
];

const companyLinks = [
  { label: "About Thakurgaon", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Submit a Listing", href: "/contact#submit" },
  { label: "Admin", href: "/admin" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-primary text-white">
      <div className="absolute inset-0 bg-hero-glow opacity-60" />
      <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-secondary/20 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />

      <Container className="relative">
        <div className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300">
              Your premium digital guide to Thakurgaon, Bangladesh. Discover
              destinations, local businesses, food, and essential services — all
              in one beautiful place.
            </p>
            <div className="mt-6 space-y-3 text-sm text-slate-300">
              <p className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-accent" />
                Thakurgaon, Rangpur Division, Bangladesh
              </p>
              <p className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-accent" />
                <a
                  href="mailto:hello@thakur360.com"
                  className="transition-colors hover:text-white"
                >
                  hello@thakur360.com
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-accent" />
                <a
                  href="tel:+8801700000000"
                  className="transition-colors hover:text-white"
                >
                  +880 1700-000000
                </a>
              </p>
            </div>
            <div className="mt-6 flex items-center gap-3">
              {[
                { icon: Facebook, label: "Facebook", href: "https://facebook.com" },
                { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all hover:border-white/20 hover:bg-white/10 hover:text-white"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
                Explore
              </h3>
              <ul className="mt-4 space-y-3">
                {exploreLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-white"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
                Company
              </h3>
              <ul className="mt-4 space-y-3">
                {companyLinks.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-white"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
                Visit Thakurgaon
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                From heritage landmarks to peaceful parks and local flavors,
                Thakurgaon welcomes you with warmth and stories worth
                discovering.
              </p>
              <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-300">
                  Tagline
                </p>
                <p className="mt-2 font-display text-lg font-semibold text-white">
                  Discover Thakurgaon Like Never Before.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 py-6 text-sm text-slate-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} THAKUR360. Built for Thakurgaon.</p>
          <p className="text-slate-400">
            Crafted with care for the community.
          </p>
        </div>
      </Container>
    </footer>
  );
}
