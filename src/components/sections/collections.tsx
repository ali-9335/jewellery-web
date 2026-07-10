import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { collections } from "@/config/content";
import { getWhatsAppLink } from "@/config/site";
import { Section, Container, SectionHeader } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/reveal";

interface CollectionsProps {
  showCta?: boolean;
}

export function Collections({ showCta = true }: CollectionsProps) {
  return (
    <Section id="collections" className="bg-secondary/40">
      <Container>
        <SectionHeader
          overline="The Collections"
          title="Curated for every chapter of life"
          subtitle="From a bride's first set to a milestone gift, explore jewellery crafted for life's most precious moments."
        />

        <RevealGroup className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((c) => (
            <RevealItem key={c.id}>
              <a
                href={getWhatsAppLink(
                  `Namaste Aabharan! I'd love to see your ${c.name} collection. Could you share pieces and pricing?`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center text-center"
              >
                {/* Arch image with gold frame */}
                <div className="relative w-full">
                  <div className="arch absolute -inset-2 border border-gold/0 transition-colors duration-500 group-hover:border-gold/50" aria-hidden />
                  <div className="arch relative aspect-[3/4] overflow-hidden shadow-soft">
                    <Image
                      src={c.image}
                      alt={c.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  </div>
                </div>

                <span className="mt-6 font-sans text-[0.62rem] uppercase tracking-luxe text-accent">
                  {c.meta}
                </span>
                <h3 className="mt-2 font-display text-2xl font-medium">{c.name}</h3>
                {/* gold underline reveal */}
                <span className="mt-2 h-px w-8 bg-gold/60 transition-all duration-500 group-hover:w-16" aria-hidden />
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  {c.description}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 font-sans text-[0.7rem] font-medium uppercase tracking-[0.16em] text-primary">
                  Enquire
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            </RevealItem>
          ))}
        </RevealGroup>

        {showCta ? (
          <Reveal className="mt-16 flex justify-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/collections">View all collections</Link>
            </Button>
          </Reveal>
        ) : null}
      </Container>
    </Section>
  );
}
