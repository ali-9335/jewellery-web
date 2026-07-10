import type { Metadata } from "next";
import Image from "next/image";

import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/layout/page-hero";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import { Cta } from "@/components/sections/cta";
import { Section, Container } from "@/components/ui/section";
import { Reveal } from "@/components/animations/reveal";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { DiamondMark } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Bespoke & Services",
  description: `Custom jewellery design and atelier services at ${siteConfig.name} — bespoke creation, restoration, valuation, certification and old-gold exchange, handcrafted by master artisans.`,
  alternates: { canonical: "/bespoke" },
};

export default function BespokePage() {
  return (
    <>
      <PageHero
        crumb="Bespoke"
        overline="Made For You"
        title="Bring your vision to life"
        subtitle="A piece as unique as the moment it marks. Our designers and master artisans craft bespoke jewellery, made entirely by hand."
        image="https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=2000&q=72"
      />

      {/* Intro split */}
      <Section>
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal direction="right" className="relative">
              <div className="arch absolute -inset-3 border border-gold/40" aria-hidden />
              <div className="arch relative aspect-[4/5] overflow-hidden shadow-card">
                <Image
                  src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=76"
                  alt="A bespoke diamond ring being designed"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <Reveal direction="left">
              <span className="overline">
                <DiamondMark className="size-3 text-gold" />
                Bespoke Atelier
              </span>
              <h2 className="mt-5 font-display text-4xl font-medium leading-[1.08] sm:text-5xl">
                One idea. <span className="italic text-primary">One heirloom.</span>
              </h2>
              <p className="mt-6 measure leading-relaxed text-muted-foreground">
                Whether you&apos;re reimagining inherited gold, designing a one-of-a-kind engagement
                ring, or creating a bridal set no one else will ever wear — our atelier turns your
                story into a piece you&apos;ll treasure forever.
              </p>
              <p className="mt-4 measure leading-relaxed text-muted-foreground">
                Every commission is guided personally by our designers, sketched, rendered in 3D for
                your approval, then handcrafted, hallmarked and certified.
              </p>
              <div className="mt-9">
                <WhatsAppButton topic="bespoke" size="lg">
                  Start your bespoke piece
                </WhatsAppButton>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Process />
      <Services />

      <Cta
        overline="Your Story, In Gold"
        title="Let's create something timeless"
        subtitle="Share your idea on WhatsApp or book an atelier consultation — there's no obligation, only inspiration."
        topic="bespoke"
        primaryLabel="Begin a Commission"
      />
    </>
  );
}
