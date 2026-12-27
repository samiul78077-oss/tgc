import Link from "next/link";
import {
  Trees,
  Landmark,
  Palette,
  Utensils,
  BedDouble,
  HeartHandshake,
  ArrowUpRight,
} from "lucide-react";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { exploreCategories } from "@/lib/data";

const iconMap = {
  trees: Trees,
  landmark: Landmark,
  palette: Palette,
  utensils: Utensils,
  "bed-double": BedDouble,
  "heart-handshake": HeartHandshake,
} as const;

export function Categories() {
  return (
    <section className="section-padding bg-white">
      <Container>
        <SectionHeading
          eyebrow="Explore by category"
          title="Find exactly what you're looking for"
          description="Whether you're planning a visit or exploring your hometown, start with a category."
          align="center"
          className="mx-auto"
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {exploreCategories.map((cat) => {
            const Icon = iconMap[cat.icon as keyof typeof iconMap] ?? Landmark;
            return (
              <Link
                key={cat.name}
                href={cat.href}
                className="group relative flex items-start gap-4 rounded-3xl border border-border/80 bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-soft"
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${cat.color} text-primary ring-1 ring-black/5`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-primary group-hover:text-secondary transition-colors">
                      {cat.name}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition-all group-hover:text-secondary group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {cat.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
