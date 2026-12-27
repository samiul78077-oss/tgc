import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { ServicesClient } from "./services-client";

export const metadata: Metadata = {
  title: "Local Services",
  description:
    "Essential services in Thakurgaon — emergency contacts, hospitals, transport, education, and public offices.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Local services"
        title="Essential services, when you need them"
        description="Quick access to emergency contacts, healthcare, transport, education, and public services in Thakurgaon."
        image="https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=2000&auto=format&fit=crop"
        imageAlt="City services and community infrastructure"
      />
      <ServicesClient />
    </>
  );
}
