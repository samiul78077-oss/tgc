import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Rating({
  rating,
  reviews,
  className,
  light = false,
}: {
  rating: number;
  reviews?: number;
  className?: string;
  light?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-1.5 text-sm", className)}>
      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
      <span className={cn("font-semibold", light ? "text-white" : "text-foreground")}>
        {rating.toFixed(1)}
      </span>
      {typeof reviews === "number" && (
        <span className={cn(light ? "text-slate-300" : "text-muted-foreground")}>
          ({reviews})
        </span>
      )}
    </div>
  );
}
