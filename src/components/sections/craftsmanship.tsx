import { BadgeCheck, Gem, Hammer, RefreshCw, type LucideIcon } from "lucide-react";

import { craftsmanship } from "@/config/content";
import { Section, Container, SectionHeader } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/animations/reveal";

const iconMap: Record<string, LucideIcon> = {
  BadgeCheck,
  Gem,
  Hammer,
  RefreshCw,
};

export function Craftsmanship() {
  return (
    <Section className="bg-paper">
      <Container>
        <SectionHeader
          overline="The Aabharan Promise"
          title="Crafted with conscience &amp; care"
          subtitle="Four commitments behind every piece we make — so you can buy with complete confidence."
        />

        <RevealGroup className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {craftsmanship.map((c) => {
            const Icon = iconMap[c.icon] ?? BadgeCheck;
            return (
              <RevealItem key={c.title} className="flex flex-col items-center text-center">
                <span className="flex size-16 items-center justify-center rounded-full border border-gold/40 text-primary">
                  <Icon className="size-7" />
                </span>
                <h3 className="mt-5 font-display text-xl font-medium">{c.title}</h3>
                <span className="mt-3 h-px w-8 bg-gold/50" aria-hidden />
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {c.description}
                </p>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Container>
    </Section>
  );
}
