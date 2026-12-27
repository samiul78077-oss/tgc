import Image from "next/image";
import { Container } from "@/components/shared/container";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  align = "left",
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  image: string;
  imageAlt: string;
  align?: "left" | "center";
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-primary pt-28 text-white">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/70 via-[#0F172A]/60 to-[#0F172A]/85" />
      </div>
      <div className="absolute -left-16 top-20 h-64 w-64 rounded-full bg-secondary/25 blur-3xl" />
      <div className="absolute right-0 top-10 h-56 w-56 rounded-full bg-accent/15 blur-3xl" />

      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
          {eyebrow && (
            <p className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-blue-200">
              <span className="inline-block h-px w-6 bg-blue-200" />
              {eyebrow}
              {align === "center" && <span className="inline-block h-px w-6 bg-blue-200" />}
            </p>
          )}
          <h1 className="font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {description}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </Container>
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
