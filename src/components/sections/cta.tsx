import { Phone } from "lucide-react";

import { siteConfig, type WhatsAppTopic } from "@/config/site";
import { Container } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { Reveal } from "@/components/animations/reveal";
import { Divider } from "@/components/ui/divider";

interface CtaProps {
  overline?: string;
  title: React.ReactNode;
  subtitle?: string;
  topic?: WhatsAppTopic | string;
  primaryLabel?: string;
}

/**
 * Centred call-to-action band on deep emerald with gold accents. Reused
 * at the foot of most pages — the site is completely frontend-only.
 */
export function Cta({
  overline = "Visit Us",
  title,
  subtitle,
  topic = "appointment",
  primaryLabel = "Book a Private Viewing",
}: CtaProps) {
  return (
    <section className="relative overflow-hidden bg-primary py-24 text-primary-foreground sm:py-28">
      {/* Decorative gold rings */}
      <div className="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full border border-white/10" aria-hidden />
      <div className="pointer-events-none absolute -bottom-24 -right-20 size-80 rounded-full border border-white/10" aria-hidden />

      <Container>
        <Reveal className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
          <span className="font-sans text-[0.7rem] font-medium uppercase tracking-luxe text-accent">
            {overline}
          </span>
          <h2 className="mt-4 font-display text-4xl font-medium leading-[1.08] text-white sm:text-5xl lg:text-6xl">
            {title}
          </h2>
          <Divider className="my-7 [&_span]:via-white/40 [&_svg]:text-accent" />
          {subtitle ? (
            <p className="max-w-xl leading-relaxed text-white/80">{subtitle}</p>
          ) : null}

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <WhatsAppButton topic={topic} variant="gold" size="lg">
              {primaryLabel}
            </WhatsAppButton>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/40 text-white hover:bg-white hover:text-primary"
            >
              <a href={`tel:${siteConfig.contact.phoneHref}`}>
                <Phone className="size-4" />
                {siteConfig.contact.phoneDisplay}
              </a>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
