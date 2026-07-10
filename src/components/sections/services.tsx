import {
  PencilRuler,
  Recycle,
  ScrollText,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import { services } from "@/config/content";
import { Section, Container, SectionHeader } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/animations/reveal";

const iconMap: Record<string, LucideIcon> = {
  PencilRuler,
  Sparkles,
  ScrollText,
  Recycle,
};

export function Services() {
  return (
    <Section className="bg-secondary/40">
      <Container>
        <SectionHeader
          overline="Atelier Services"
          title="Beyond the showcase"
          subtitle="From bespoke creation to lifelong care, our atelier is here for every step of your jewellery journey."
        />

        <RevealGroup className="mt-16 grid gap-6 sm:grid-cols-2">
          {services.map((s) => {
            const Icon = iconMap[s.icon] ?? Sparkles;
            return (
              <RevealItem
                key={s.title}
                className="group flex gap-5 rounded-sm border border-border bg-card p-7 transition-colors duration-300 hover:border-gold/50 sm:p-8"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-6" />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-medium">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Container>
    </Section>
  );
}
