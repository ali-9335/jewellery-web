import Image from "next/image";
import { Quote, Star } from "lucide-react";

import { testimonials } from "@/config/content";
import { siteConfig } from "@/config/site";
import { Section, Container, SectionHeader } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/animations/reveal";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={i < rating ? "size-3.5 fill-gold text-gold" : "size-3.5 text-muted-foreground/30"}
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <Section className="bg-paper">
      <Container>
        <SectionHeader
          overline="Treasured by Families"
          title="Stories worn with pride"
          subtitle={`Rated ${siteConfig.meta.rating} of 5 across ${siteConfig.meta.reviewCount}+ reviews — a few words from the families we're honoured to serve.`}
        />

        <RevealGroup className="mt-16 grid gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <RevealItem
              key={t.name}
              className="relative flex flex-col rounded-sm border border-border bg-card p-7 shadow-soft sm:p-9"
            >
              <Quote className="size-8 text-gold/30" />
              <p className="mt-4 flex-1 font-display text-xl font-medium italic leading-relaxed text-foreground/90">
                {t.quote}
              </p>
              <div className="mt-7 flex items-center gap-4 border-t border-border pt-5">
                <div className="relative size-12 shrink-0 overflow-hidden rounded-full ring-1 ring-gold/40">
                  <Image src={t.avatar} alt={t.name} fill sizes="48px" className="object-cover" />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-display text-lg font-medium leading-tight">{t.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{t.role}</p>
                </div>
                <div className="ml-auto">
                  <Stars rating={t.rating} />
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
