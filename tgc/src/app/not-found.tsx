import Link from "next/link";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 pt-28 pb-16">
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-secondary">
          <Compass className="h-8 w-8" />
        </div>
        <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
          404
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-primary">
          Page not found
        </h1>
        <p className="mt-4 max-w-md text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get
          you back to exploring Thakurgaon.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Button asChild variant="secondary">
            <Link href="/">Go home</Link>
          </Button>
          <Button asChild variant="outline-dark">
            <Link href="/explore">Explore places</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
