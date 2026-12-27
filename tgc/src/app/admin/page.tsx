import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  LayoutDashboard,
  MapPin,
  Store,
  CalendarDays,
  Plus,
  ExternalLink,
  LogOut,
  ShieldCheck,
  Database,
  Info,
} from "lucide-react";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { createServerSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { destinations, businesses, events } from "@/lib/data";

export const metadata: Metadata = {
  title: "Admin",
  description: "Manage THAKUR360 listings.",
};

function isAdminEmail(email?: string | null) {
  if (!email) return false;
  const list = (process.env.NEXT_PUBLIC_ADMIN_EMAILS || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  // If no allowlist is configured, any authenticated user is treated as admin (dev-friendly).
  if (list.length === 0) return true;
  return list.includes(email.toLowerCase());
}

export default async function AdminPage() {
  const configured = isSupabaseConfigured();

  if (!configured) {
    return (
      <div className="min-h-screen bg-slate-50 pt-28 pb-16">
        <Container>
          <div className="mx-auto max-w-2xl rounded-3xl border border-border/80 bg-white p-8 shadow-soft">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
              <Database className="h-6 w-6" />
            </div>
            <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-primary">
              Admin dashboard
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              The admin dashboard uses Supabase for authentication and data management.
              Supabase is not configured in this environment, so the site is running on
              built-in mock data.
            </p>
            <div className="mt-6 rounded-2xl bg-slate-50 p-5 text-sm text-slate-700">
              <p className="font-semibold text-primary">To enable admin features:</p>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
                <li>Create a Supabase project and run the SQL in <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">supabase/schema.sql</code>.</li>
                <li>Copy <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">.env.example</code> to <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">.env.local</code> and set your keys.</li>
                <li>Set <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">NEXT_PUBLIC_ADMIN_EMAILS</code> to restrict access.</li>
                <li>Restart the dev server and sign in at <Link href="/auth/login" className="text-secondary underline underline-offset-4">/auth/login</Link>.</li>
              </ol>
            </div>
            <div className="mt-6 flex gap-3">
              <Button asChild variant="secondary">
                <Link href="/">Go to site</Link>
              </Button>
              <Button asChild variant="outline-dark">
                <Link href="/auth/login">Login page</Link>
              </Button>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  const supabase = await createServerSupabase();
  const {
    data: { user },
  } = (await supabase?.auth.getUser()) || { data: { user: null } };

  if (!user) {
    redirect("/auth/login");
  }

  const allowed = isAdminEmail(user.email);

  // Lightweight counts: try Supabase tables, fall back to mock counts.
  async function countTable(table: string, fallback: number) {
    if (!supabase) return { count: fallback, source: "mock" as const };
    const { count, error } = await supabase.from(table).select("*", { count: "exact", head: true });
    if (error) return { count: fallback, source: "mock" as const };
    return { count: count ?? fallback, source: "supabase" as const };
  }

  const [destCount, bizCount, eventCount] = await Promise.all([
    countTable("destinations", destinations.length),
    countTable("businesses", businesses.length),
    countTable("events", events.length),
  ]);

  const usingMock = [destCount, bizCount, eventCount].some((c) => c.source === "mock");

  const stats = [
    { label: "Destinations", value: destCount.count, icon: MapPin, href: "/explore", color: "bg-emerald-50 text-emerald-700" },
    { label: "Businesses", value: bizCount.count, icon: Store, href: "/businesses", color: "bg-blue-50 text-blue-700" },
    { label: "Events", value: eventCount.count, icon: CalendarDays, href: "/events", color: "bg-amber-50 text-amber-700" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-16">
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
              <LayoutDashboard className="h-4 w-4" />
              Admin dashboard
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              Welcome back
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Signed in as <span className="font-medium text-foreground">{user.email}</span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant={allowed ? "success" : "accent"}>
              <ShieldCheck className="h-3.5 w-3.5" />
              {allowed ? "Admin access" : "Read-only"}
            </Badge>
            <form action="/auth/signout" method="post">
              <Button type="submit" variant="outline-dark" size="sm">
                <LogOut className="h-4 w-4" /> Sign out
              </Button>
            </form>
          </div>
        </div>

        {!allowed && (
          <div className="mt-6 rounded-2xl border border-amber-100 bg-amber-50 px-5 py-4 text-sm text-amber-800">
            Your account is authenticated but not listed in <code className="rounded bg-amber-100 px-1.5 py-0.5 text-xs">NEXT_PUBLIC_ADMIN_EMAILS</code>. 
            You can view this dashboard, but management actions should be restricted in production.
          </div>
        )}

        {usingMock && (
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 px-5 py-4 text-sm text-blue-800">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              Showing mock-data counts because Supabase tables were not found or not accessible.
              Run <code className="rounded bg-blue-100 px-1.5 py-0.5 text-xs">supabase/schema.sql</code> in your Supabase project to enable live data.
            </p>
          </div>
        )}

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {stats.map((stat) => (
            <Link
              key={stat.label}
              href={stat.href}
              className="group rounded-3xl border border-border/80 bg-white p-6 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <p className="mt-2 font-display text-4xl font-bold text-primary">{stat.value}</p>
                </div>
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${stat.color}`}>
                  <stat.icon className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-secondary">
                View {stat.label.toLowerCase()} <ExternalLink className="h-3.5 w-3.5" />
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-border/80 bg-white p-6 shadow-soft sm:p-8">
            <h2 className="font-display text-xl font-semibold text-primary">Manage content</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              This starter admin shows live counts and provides the structure for managing listings.
              Connect the forms below to your Supabase tables to enable full CRUD.
            </p>
            <div className="mt-6 space-y-3">
              {[
                { label: "Add a destination", href: "/contact#submit", icon: MapPin },
                { label: "Add a business listing", href: "/contact#submit", icon: Store },
                { label: "Add an event", href: "/contact#submit", icon: CalendarDays },
              ].map((action) => (
                <Link
                  key={action.label}
                  href={action.href}
                  className="flex items-center justify-between rounded-2xl border border-border bg-slate-50/50 px-4 py-4 text-sm font-medium text-primary transition-colors hover:bg-slate-50 hover:border-slate-300"
                >
                  <span className="inline-flex items-center gap-3">
                    <action.icon className="h-4 w-4 text-secondary" />
                    {action.label}
                  </span>
                  <Plus className="h-4 w-4 text-slate-400" />
                </Link>
              ))}
            </div>
            <p className="mt-5 text-xs text-slate-500">
              Tip: For full CRUD, build admin forms that insert/update rows in the Supabase
              <code className="mx-1 rounded bg-slate-100 px-1 py-0.5">destinations</code>,
              <code className="mx-1 rounded bg-slate-100 px-1 py-0.5">businesses</code>, and
              <code className="mx-1 rounded bg-slate-100 px-1 py-0.5">events</code> tables.
            </p>
          </div>

          <div className="rounded-3xl border border-border/80 bg-white p-6 shadow-soft sm:p-8">
            <h2 className="font-display text-xl font-semibold text-primary">Quick links</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Handy links for managing and previewing the site.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                { label: "View homepage", href: "/" },
                { label: "Explore page", href: "/explore" },
                { label: "Business directory", href: "/businesses" },
                { label: "Food & dining", href: "/food" },
                { label: "Services", href: "/services" },
                { label: "Events", href: "/events" },
                { label: "Contact / submissions", href: "/contact" },
                { label: "Supabase dashboard", href: "https://supabase.com/dashboard" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                  className="inline-flex items-center justify-between rounded-2xl border border-border px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-primary"
                >
                  {link.label}
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
