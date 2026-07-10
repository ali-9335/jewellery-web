import Link from "next/link";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

/**
 * Brand logo — a serif wordmark with a small diamond motif and a
 * letter-spaced descriptor. Replace the mark with the client's logo
 * when customising. Text reads from siteConfig.
 */
export function Logo({
  className,
  align = "left",
}: {
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className={cn(
        "group flex flex-col",
        align === "center" ? "items-center text-center" : "items-start",
        className,
      )}
    >
      <span className="flex items-center gap-2">
        <svg viewBox="0 0 24 24" className="size-4 text-gold" fill="none" aria-hidden="true">
          <path
            d="M12 2 22 9l-10 13L2 9z M2 9h20 M12 2 7 9l5 13 5-13z"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
        <span className="font-display text-2xl font-semibold leading-none tracking-wide text-foreground">
          {siteConfig.shortName}
        </span>
      </span>
      <span className="mt-1 font-sans text-[0.55rem] font-medium uppercase tracking-luxe text-muted-foreground">
        Fine Jewellery
      </span>
    </Link>
  );
}
