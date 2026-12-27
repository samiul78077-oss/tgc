import type { Metadata } from "next";
import Link from "next/link";
import { Shield, ArrowLeft } from "lucide-react";
import { Container } from "@/components/shared/container";
import { LoginForm } from "./login-form";
import { isSupabaseConfigured } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Admin Login",
  description: "Sign in to manage THAKUR360 listings.",
};

export default function LoginPage() {
  const configured = isSupabaseConfigured();

  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-16">
      <Container className="max-w-lg">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>

        <div className="mt-6 rounded-3xl border border-border/80 bg-white p-6 shadow-soft sm:p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-secondary">
            <Shield className="h-6 w-6" />
          </div>
          <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-primary">
            Admin sign in
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Sign in to manage destinations, businesses, and listings on THAKUR360.
          </p>

          <div className="mt-8">
            {configured ? (
              <LoginForm />
            ) : (
              <div className="rounded-2xl border border-amber-100 bg-amber-50 p-5">
                <p className="text-sm font-semibold text-amber-900">
                  Supabase is not configured
                </p>
                <p className="mt-2 text-sm leading-relaxed text-amber-800/80">
                  To enable authentication, set{" "}
                  <code className="rounded bg-amber-100 px-1.5 py-0.5 text-xs">NEXT_PUBLIC_SUPABASE_URL</code>{" "}
                  and{" "}
                  <code className="rounded bg-amber-100 px-1.5 py-0.5 text-xs">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>{" "}
                  in your <code className="rounded bg-amber-100 px-1.5 py-0.5 text-xs">.env.local</code> file.
                  The public site works without Supabase using built-in mock data.
                </p>
              </div>
            )}
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Admin access is intended for site maintainers.
        </p>
      </Container>
    </div>
  );
}
