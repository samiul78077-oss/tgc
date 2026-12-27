import Link from "next/link";
import { Compass } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({
  light = false,
  className,
}: {
  light?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-2.5", className)}
      aria-label="THAKUR360 home"
    >
      <span
        className={cn(
          "relative flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105",
          light
            ? "bg-white/15 text-white ring-1 ring-white/20 backdrop-blur-sm"
            : "bg-primary text-white shadow-soft",
        )}
      >
        <Compass className="h-5 w-5" />
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-accent ring-2 ring-white/20" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-lg font-bold tracking-tight",
            light ? "text-white" : "text-primary",
          )}
        >
          THAKUR<span className="text-secondary">360</span>
        </span>
        <span
          className={cn(
            "mt-0.5 text-[10px] font-semibold uppercase tracking-[0.22em]",
            light ? "text-slate-300" : "text-slate-500",
          )}
        >
          Thakurgaon
        </span>
      </span>
    </Link>
  );
}
