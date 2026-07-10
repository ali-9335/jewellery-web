import type { Metadata } from "next";
import Image from "next/image";

import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/layout/page-hero";
import { Intro } from "@/components/sections/intro";
import { Craftsmanship } from "@/components/sections/craftsmanship";
import { Stats } from "@/components/sections/stats";
import { Testimonials } from "@/components/sections/testimonials";
import { Cta } from "@/components/sections/cta";
import { Section, Container } from "@/components/ui/section";
import { Reveal } from "@/components/animations/reveal";
import { Divider } from "@/components/ui/divider";

const years = new Date().getFullYear() - siteConfig.meta.foundedYear;

export const metadata: Metadata = {
  title: "About Us",
  description: `The story of ${siteConfig.name} — ${years}+ years of master craftsmanship, trust and heritage jewellery-making in ${siteConfig.address.city}.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        overline="Our Legacy"
        title="A house built on trust"
        subtitle={`For over ${years} years, ${siteConfig.name} has crafted jewellery that families across ${siteConfig.address.city} pass down with pride.`}
        image="https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=2000&q=72"
      />

      <Intro />
      <Stats />

      {/* Master jeweller quote */}
      <Section className="bg-primary text-primary-foreground">
        <Container>
          <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <Divider className="mb-8 [&_span]:via-white/40 [&_svg]:text-accent" />
            <blockquote className="font-display text-3xl font-medium italic leading-snug text-white sm:text-4xl lg:text-[2.75rem]">
              &ldquo;We don&apos;t simply sell jewellery. We craft the heirlooms your grandchildren
              will one day call their own.&rdquo;
            </blockquote>
            <div className="mt-8 flex items-center gap-4">
              <div className="relative size-14 overflow-hidden rounded-full ring-1 ring-accent/50">
                <Image
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=72"
                  alt="Master jeweller and founder"
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div className="text-left">
                <p className="font-display text-xl font-medium text-white">Rajendra Soni</p>
                <p className="font-sans text-[0.7rem] uppercase tracking-[0.16em] text-accent">
                  Founder &amp; Master Jeweller
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Craftsmanship />
      <Testimonials />

      <Cta
        overline="Meet Us In Person"
        title="Step into our world"
        subtitle="Experience our craftsmanship first-hand. Book a private viewing at our boutique on WhatsApp."
        topic="appointment"
        primaryLabel="Book a Visit"
      />
    </>
  );
}
