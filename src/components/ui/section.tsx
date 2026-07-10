import * as React from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/animations/reveal";
import { DiamondMark } from "@/components/ui/icons";

/**
 * Section — a full-width, generously-padded landmark wrapper used by
 * every page section. Pass an `id` so the navbar anchors can scroll to it.
 */
export function Section({
  id,
  className,
  children,
  as: Tag = "section",
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
  as?: "section" | "div";
}) {
  return (
    <Tag id={id} className={cn("scroll-mt-24 py-20 sm:py-24 lg:py-32", className)}>
      {children}
    </Tag>
  );
}

export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("container mx-auto", className)}>{children}</div>;
}

/**
 * SectionHeader — refined, editorial heading block: a letter-spaced
 * overline flanked by a diamond, a thin high-contrast serif title and an
 * optional subtitle. Centred by default for an elegant, symmetric feel.
 */
export function SectionHeader({
  overline,
  title,
  subtitle,
  align = "center",
  className,
  light,
}: {
  overline?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
  light?: boolean;
}) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-5",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {overline ? (
        <span
          className={cn(
            "flex items-center gap-3 font-sans text-[0.7rem] font-medium uppercase tracking-luxe",
            light ? "text-accent" : "text-accent",
          )}
        >
          <DiamondMark className="size-3 text-gold" />
          {overline}
        </span>
      ) : null}
      <h2
        className={cn(
          "max-w-3xl font-display text-4xl font-medium leading-[1.08] sm:text-5xl lg:text-[3.5rem]",
          light ? "text-white" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={cn(
            "measure text-base leading-relaxed sm:text-[1.05rem]",
            light ? "text-white/75" : "text-muted-foreground",
            align === "center" && "mx-auto",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
