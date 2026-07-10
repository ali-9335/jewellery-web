import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { signaturePieces } from "@/config/content";
import { getWhatsAppLink } from "@/config/site";
import { Section, Container, SectionHeader } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { RevealGroup, RevealItem } from "@/components/animations/reveal";

export function Signature() {
  return (
    <Section id="signature">
      <Container>
        <SectionHeader
          overline="Maison Favourites"
          title="Signature pieces"
          subtitle="A glimpse of the designs our patrons treasure most — each one a small work of art."
        />

        <RevealGroup className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {signaturePieces.map((piece) => (
            <RevealItem key={piece.id}>
              <a
                href={getWhatsAppLink(
                  `Namaste Aabharan! I'm interested in the "${piece.name}" (${piece.category}). Is it available?`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-border bg-card">
                  <Image
                    src={piece.image}
                    alt={piece.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {piece.badge ? (
                    <Badge variant="outline" className="absolute left-3 top-3">
                      {piece.badge}
                    </Badge>
                  ) : null}
                  {/* hover sheen */}
                  <div className="absolute inset-0 -translate-x-full bg-sheen transition-transform duration-1000 group-hover:translate-x-full" aria-hidden />
                </div>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-sans text-[0.6rem] uppercase tracking-[0.16em] text-accent">
                      {piece.category}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-medium leading-tight">
                      {piece.name}
                    </h3>
                  </div>
                  <ArrowRight className="mt-1 size-4 shrink-0 text-gold transition-transform group-hover:translate-x-1" />
                </div>
                <p className="mt-1 font-sans text-sm text-muted-foreground">{piece.price}</p>
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
