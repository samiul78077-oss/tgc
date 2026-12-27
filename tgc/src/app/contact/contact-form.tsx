"use client";

import * as React from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = React.useState<Status>("idle");
  const [error, setError] = React.useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl border border-emerald-100 bg-emerald-50/50 p-8 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-semibold text-primary">
          Submission received
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
          Thank you for helping grow THAKUR360. We’ll review your submission and
          publish it once the details are verified.
        </p>
        <Button variant="secondary" className="mt-6" onClick={() => setStatus("idle")}>
          Submit another
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl border border-border/80 bg-white p-6 shadow-soft sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Your name *</Label>
          <Input id="name" name="name" required placeholder="Full name" autoComplete="name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email address *</Label>
          <Input id="email" name="email" type="email" required placeholder="you@example.com" autoComplete="email" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone (optional)</Label>
          <Input id="phone" name="phone" type="tel" placeholder="+880 1XXX-XXXXXX" autoComplete="tel" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="type">Submission type *</Label>
          <select
            id="type"
            name="type"
            required
            defaultValue="business"
            className="flex h-11 w-full rounded-full border border-border bg-white px-4 py-2 text-sm text-foreground shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/40 focus-visible:border-secondary"
          >
            <option value="destination">Destination / Place</option>
            <option value="business">Business</option>
            <option value="restaurant">Restaurant / Food</option>
            <option value="service">Local Service</option>
            <option value="event">Event</option>
            <option value="feedback">General Feedback</option>
          </select>
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="subject">Listing / subject name *</Label>
          <Input id="subject" name="subject" required placeholder="e.g. Cafe North, Heritage Walk..." />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="location">Location / address</Label>
          <Input id="location" name="location" placeholder="Area, road, or landmark in Thakurgaon" />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="message">Details *</Label>
          <Textarea
            id="message"
            name="message"
            required
            placeholder="Tell us about this place — what it offers, hours, contact info, or anything helpful..."
            className="min-h-[140px]"
          />
        </div>
      </div>

      {status === "error" && (
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          By submitting, you agree that the information may be reviewed and published on THAKUR360.
        </p>
        <Button type="submit" variant="secondary" size="lg" disabled={status === "submitting"} className="shrink-0">
          {status === "submitting" ? "Sending..." : "Send submission"}
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </form>
  );
}
