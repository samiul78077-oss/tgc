import Link from "next/link";
import { ArrowRight, PlusCircle } from "lucide-react";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";

export function CtaBand() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-secondary to-blue-700 px-8 py-12 text-white shadow-glow sm:px-12 sm:py-16">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-10 left-10 h-40 w-40 rounded-full bg-amber-300/20 blur-2xl" />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-100">
                Be part of THAKUR360
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Know a great place in Thakurgaon?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-blue-100 sm:text-lg">
                Help locals and visitors discover the best of the district. Submit
                a destination, business, or service and put it on the map.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button asChild variant="accent" size="lg">
                <Link href="/contact#submit">
                  <PlusCircle className="h-4 w-4" />
                  Submit a listing
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10"
              >
                <Link href="/explore">
                  Explore now <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
