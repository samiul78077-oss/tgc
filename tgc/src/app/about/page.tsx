import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Leaf, Landmark, Heart, ArrowRight, Sun, Droplets, Wheat } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Thakurgaon",
  description: "Learn about Thakurgaon district in northern Bangladesh — its heritage, culture, landscape, and what makes it worth discovering.",
};

const highlights = [
  { icon: Landmark, title: "Heritage & history", description: "From zamindar-era architecture to sacred landmarks, Thakurgaon carries stories of the region's layered past." },
  { icon: Leaf, title: "Green landscapes", description: "Open fields, riverbanks, and quiet rural scenery give the district a calm, refreshing character." },
  { icon: Heart, title: "Warm community", description: "Known for hospitality and a close-knit feel, Thakurgaon welcomes visitors with genuine local warmth." },
  { icon: Wheat, title: "Agricultural heartland", description: "Agriculture shapes daily life here, with seasonal rhythms that define the district's culture and economy." },
];

const quickFacts = [
  { label: "Division", value: "Rangpur" },
  { label: "Country", value: "Bangladesh" },
  { label: "Region", value: "Northern Bangladesh" },
  { label: "Character", value: "Heritage, nature, community" },
  { label: "Best season to visit", value: "October – March" },
  { label: "Local vibe", value: "Calm, welcoming, authentic" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Thakurgaon"
        title="A district with quiet beauty and deep roots"
        description="Thakurgaon is a northern district of Bangladesh where heritage, nature, and everyday warmth come together. Here's a closer look."
        image="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=2000&auto=format&fit=crop"
        imageAlt="Scenic landscape of northern Bangladesh"
      />
      <section className="section-padding bg-background">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="The district"
                title="Where the north feels like home"
                description="Thakurgaon sits in the Rangpur Division of northern Bangladesh. It's a place shaped by rivers, farmland, and a history that lives on in its landmarks and local traditions."
              />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
                <p>
                  For visitors, Thakurgaon offers something increasingly rare: an
                  unhurried, authentic experience. You can spend a morning at a
                  heritage site, an afternoon by a river bridge, and an evening
                  enjoying local food — all without the noise of a crowded tourist
                  trail.
                </p>
                <p>
                  For residents, it&apos;s home — a district of familiar streets, trusted
                  businesses, and community pride. THAKUR360 was built to celebrate
                  both perspectives: helping newcomers discover Thakurgaon and helping
                  locals find what they need, faster.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="secondary">
                  <Link href="/explore">Explore destinations <ArrowRight className="h-4 w-4" /></Link>
                </Button>
                <Button asChild variant="outline-dark">
                  <Link href="/businesses">Browse businesses</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-soft">
                <Image
                  src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop"
                  alt="Green fields under an open sky"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 hidden rounded-3xl border border-border/80 bg-white p-5 shadow-xl sm:block">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-display text-lg font-semibold text-primary">Thakurgaon</p>
                    <p className="text-sm text-muted-foreground">Rangpur Division, BD</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
      <section className="section-padding bg-white">
        <Container>
          <SectionHeading
            eyebrow="What makes it special"
            title="More than a dot on the map"
            description="A few reasons Thakurgaon stays with the people who visit."
            align="center"
            className="mx-auto"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h) => (
              <div key={h.title} className="rounded-3xl border border-border/80 bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-secondary">
                  <h.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-primary">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{h.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <section className="section-padding bg-slate-50/70">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow="Quick facts" title="Thakurgaon at a glance" description="A few essentials to know before you explore." />
              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-soft border border-border/60">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600"><Sun className="h-5 w-5" /></div>
                  <div>
                    <p className="font-medium text-primary">Best time to visit</p>
                    <p className="mt-1 text-sm text-muted-foreground">The cooler months (October to March) are the most comfortable for exploring outdoors.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-soft border border-border/60">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600"><Droplets className="h-5 w-5" /></div>
                  <div>
                    <p className="font-medium text-primary">Monsoon season</p>
                    <p className="mt-1 text-sm text-muted-foreground">June to September brings rain and lush greenery — beautiful, but plan travel accordingly.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-3xl border border-border/80 bg-white shadow-soft">
                <div className="border-b border-border px-6 py-5"><h3 className="font-display text-lg font-semibold text-primary">District snapshot</h3></div>
                <dl className="divide-y divide-border">
                  {quickFacts.map((fact) => (
                    <div key={fact.label} className="grid grid-cols-1 gap-1 px-6 py-4 sm:grid-cols-3 sm:gap-4">
                      <dt className="text-sm font-medium text-slate-500">{fact.label}</dt>
                      <dd className="text-sm font-medium text-primary sm:col-span-2">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <p className="mt-4 text-xs text-slate-500">Note: This page provides general district information. For official statistics and administrative details, consult government sources.</p>
            </div>
          </div>
        </Container>
      </section>
      <section className="py-16 sm:py-20">
        <Container>
          <div className="relative overflow-hidden rounded-[2rem] bg-primary px-8 py-12 text-white sm:px-12">
            <div className="absolute inset-0 bg-hero-glow opacity-60" />
            <div className="relative max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-200">Start exploring</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">Ready to see Thakurgaon for yourself?</h2>
              <p className="mt-4 text-slate-300">Browse destinations, find local favorites, and plan a visit that feels personal.</p>
              <div className="mt-8">
                <Button asChild variant="accent" size="lg">
                  <Link href="/explore">Explore now <ArrowRight className="h-4 w-4" /></Link>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
