import type { Metadata } from "next";
import Image from "next/image";

import { siteConfig } from "@/config/site";
import { gallery } from "@/config/content";
import { PageHero } from "@/components/layout/page-hero";
import { Cta } from "@/components/sections/cta";
import { Section, Container } from "@/components/ui/section";
import { Reveal } from "@/components/animations/reveal";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Gallery",
  description: `A visual lookbook from ${siteConfig.name} — bridal sets, certified diamonds, handcrafted gold and gemstone jewellery photographed in detail.`,
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        crumb="Gallery"
        overline="The Lookbook"
        title="An exhibition of craft"
        subtitle="Linger over the detail — the settings, the stones and the finishing that define every Aabharan piece."
        image="https://images.unsplash.com/photo-1599459183200-59c7687a0275?auto=format&fit=crop&w=2000&q=72"
      />

      <Section>
        <Container>
          <Reveal>
            <div className="grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[230px] sm:gap-4 lg:grid-cols-4">
              {gallery.map((photo, i) => (
                <figure
                  key={`${photo.src}-${i}`}
                  className={cn(
                    "group relative overflow-hidden rounded-sm border border-border",
                    photo.span,
                  )}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading={i < 4 ? "eager" : "lazy"}
                  />
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-foreground/60 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <figcaption className="font-sans text-[0.62rem] uppercase tracking-[0.16em] text-white">
                      <span className="rounded-sm bg-accent px-2 py-0.5 text-accent-foreground">
                        {photo.category}
                      </span>
                    </figcaption>
                  </div>
                </figure>
              ))}
            </div>
          </Reveal>
        </Container>
      </Section>

      <Cta
        overline="See Them In Person"
        title="Photographs don't do them justice"
        subtitle="Visit our boutique to see these pieces sparkle in person, or request more images on WhatsApp."
        topic="appointment"
        primaryLabel="Book a Viewing"
      />
    </>
  );
}
