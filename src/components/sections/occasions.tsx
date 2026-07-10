import Image from "next/image";

import { occasions } from "@/config/content";
import { getWhatsAppLink } from "@/config/site";
import { Section, Container, SectionHeader } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/animations/reveal";

export function Occasions() {
  return (
    <Section className="bg-secondary/40">
      <Container>
        <SectionHeader
          overline="Shop by Occasion"
          title="The right piece for every moment"
          subtitle="Whatever you're celebrating, we'll help you find — or create — something unforgettable."
        />

        <RevealGroup className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {occasions.map((o) => (
            <RevealItem key={o.name}>
              <a
                href={getWhatsAppLink(
                  `Namaste Aabharan! I'm looking for ${o.name} jewellery. Could you help me?`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex aspect-[3/4] items-end justify-center overflow-hidden rounded-sm"
              >
                <Image
                  src={o.image}
                  alt={o.name}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />
                <h3 className="relative mb-6 font-display text-2xl font-medium text-white">
                  {o.name}
                  <span className="mx-auto mt-2 block h-px w-6 bg-accent transition-all duration-500 group-hover:w-12" />
                </h3>
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
