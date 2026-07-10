import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/config/site";
import { Section, Container } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/animations/reveal";
import { DiamondMark } from "@/components/ui/icons";

export function Intro() {
  const years = new Date().getFullYear() - siteConfig.meta.foundedYear;

  return (
    <Section>
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Stacked images */}
          <Reveal direction="right" className="relative">
            <div className="relative aspect-[4/5] w-[78%] overflow-hidden rounded-sm shadow-card">
              <Image
                src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=74"
                alt="A master artisan's handcrafted gold necklace"
                fill
                sizes="(max-width: 1024px) 80vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-0 right-0 aspect-square w-[52%] overflow-hidden rounded-sm border-4 border-background shadow-card">
              <Image
                src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=74"
                alt="A certified diamond solitaire"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            {/* Years seal */}
            <div className="absolute -left-4 top-6 flex size-24 flex-col items-center justify-center rounded-full border border-gold/50 bg-background text-center shadow-soft sm:size-28">
              <span className="font-display text-3xl font-semibold text-primary">{years}+</span>
              <span className="font-sans text-[0.55rem] uppercase tracking-[0.16em] text-muted-foreground">
                Years
              </span>
            </div>
          </Reveal>

          {/* Copy */}
          <Reveal direction="left">
            <span className="overline">
              <DiamondMark className="size-3 text-gold" />
              Our Heritage
            </span>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.08] sm:text-5xl">
              Three generations of
              <span className="italic text-primary"> master craftsmanship</span>
            </h2>
            <p className="mt-6 measure leading-relaxed text-muted-foreground">
              Since {siteConfig.meta.foundedYear}, {siteConfig.name} has been more than a jewellery
              house — it is a family legacy. From a single artisan&apos;s workbench to a celebrated
              atelier, our devotion to detail, purity and trust has never wavered.
            </p>
            <p className="mt-4 measure leading-relaxed text-muted-foreground">
              Every piece is designed in-house and finished entirely by hand, marrying age-old Indian
              techniques with contemporary elegance — created not just to be worn, but to be passed down.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/about">Our Story</Link>
              </Button>
              <Button asChild variant="link" size="lg">
                <Link href="/bespoke">Discover bespoke design →</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
