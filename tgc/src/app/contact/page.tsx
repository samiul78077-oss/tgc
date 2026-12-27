import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/container";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with THAKUR360 or submit a place, business, or event for listing in Thakurgaon.",
};

const contactCards = [
  {
    icon: Mail,
    title: "Email us",
    value: "hello@thakur360.com",
    href: "mailto:hello@thakur360.com",
    note: "We reply within 1–2 business days.",
  },
  {
    icon: Phone,
    title: "Call us",
    value: "+880 1700-000000",
    href: "tel:+8801700000000",
    note: "Sun–Thu, 10:00 AM – 6:00 PM.",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Thakurgaon, Bangladesh",
    href: "https://www.google.com/maps/search/?api=1&query=Thakurgaon+Bangladesh",
    note: "Rangpur Division, northern Bangladesh.",
  },
  {
    icon: Clock,
    title: "Response time",
    value: "1–2 business days",
    note: "Listings are reviewed before publishing.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's put Thakurgaon on the map"
        description="Have a question, a suggestion, or a place to share? We'd love to hear from you."
        image="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2000&auto=format&fit=crop"
        imageAlt="People collaborating warmly"
      />

      <section className="py-10 sm:py-14">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {contactCards.map((card) => (
              <div
                key={card.title}
                className="rounded-3xl border border-border/80 bg-white p-6 shadow-soft"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-secondary">
                  <card.icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-display text-lg font-semibold text-primary">
                  {card.title}
                </h2>
                {card.href ? (
                  <a
                    href={card.href}
                    className="mt-1 block text-sm font-medium text-secondary hover:underline underline-offset-4"
                    target={card.href.startsWith("http") ? "_blank" : undefined}
                    rel={card.href.startsWith("http") ? "noreferrer" : undefined}
                  >
                    {card.value}
                  </a>
                ) : (
                  <p className="mt-1 text-sm font-medium text-foreground">{card.value}</p>
                )}
                <p className="mt-2 text-sm text-muted-foreground">{card.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12" id="submit">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
                Submit a listing
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                Help others discover a great place
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Know a destination, restaurant, shop, or service that belongs on
                THAKUR360? Share the details below. We review every submission to
                keep the directory accurate and useful.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  {
                    title: "Share accurate details",
                    text: "Name, location, and contact info help us verify the listing faster.",
                  },
                  {
                    title: "We review before publishing",
                    text: "Every submission is checked to keep THAKUR360 trustworthy.",
                  },
                  {
                    title: "Community-powered",
                    text: "Your local knowledge helps residents and visitors alike.",
                  },
                ].map((item, i) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-secondary">
                      {i + 1}
                    </div>
                    <div>
                      <p className="font-medium text-primary">{item.title}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-3xl border border-amber-100 bg-amber-50/60 p-5">
                <p className="text-sm font-semibold text-amber-900">A note on verification</p>
                <p className="mt-2 text-sm leading-relaxed text-amber-800/80">
                  THAKUR360 aims to publish accurate, helpful information. Listings
                  marked as unverified should be confirmed with the owner or local
                  sources before relying on them.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
