import Link from "next/link";
import { Gem } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export default function NotFound() {
  return (
    <div className="flex min-h-[85svh] flex-col items-center justify-center px-6 py-32 text-center">
      <Gem className="size-10 text-accent" />
      <p className="mt-6 font-display text-7xl font-semibold text-primary sm:text-8xl">404</p>
      <h1 className="mt-2 font-display text-3xl sm:text-4xl">This piece has been set aside</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        The page you&apos;re looking for has moved or never existed. Let us guide you back to the
        {" "}
        {siteConfig.shortName} collection.
      </p>
      <Button asChild size="lg" className="mt-8">
        <Link href="/">Return home</Link>
      </Button>
    </div>
  );
}
