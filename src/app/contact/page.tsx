import type { Metadata } from "next";
import Link from "next/link";
import {
  CalendarHeart,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";

import { siteConfig, getWhatsAppLink } from "@/config/site";
import { PageHero } from "@/components/layout/page-hero";
import { Faq } from "@/components/sections/faq";
import { FaqJsonLd } from "@/components/seo/json-ld";
import { Section, Container } from "@/components/ui/section";
import { Reveal } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { WhatsAppIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Contact & Boutique",
  description: `Visit ${siteConfig.name} in ${siteConfig.address.city}, or message us on WhatsApp to book a private viewing, ask about a piece or begin a bespoke commission. Find our address, hours and map here.`,
  alternates: { canonical: "/contact" },
};

const socials = [
  { href: siteConfig.social.instagram, label: "Instagram", Icon: Instagram },
  { href: siteConfig.social.facebook, label: "Facebook", Icon: Facebook },
  { href: siteConfig.social.youtube, label: "YouTube", Icon: Youtube },
];

export default function ContactPage() {
  const { address, contact, hours } = siteConfig;

  return (
    <>
      <PageHero
        crumb="Contact"
        overline="Get In Touch"
        title="Visit us, or message away"
        subtitle="The quickest way to book a private viewing, enquire about a piece or begin a bespoke commission is a quick WhatsApp message — we reply within hours."
        image="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=2000&q=72"
      />

      <Section>
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="flex flex-col gap-6">
              <Reveal className="rounded-sm border border-gold/30 bg-card p-8 shadow-soft sm:p-10">
                <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <CalendarHeart className="size-6" />
                </span>
                <h2 className="mt-5 font-display text-3xl font-medium">Book a private viewing</h2>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  Browse our finest pieces in comfort, with a dedicated consultant — perfect for
                  bridal, high-value and bespoke enquiries.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <WhatsAppButton topic="appointment" size="lg">
                    Book appointment
                  </WhatsAppButton>
                  <Button asChild size="lg" variant="outline">
                    <a href={getWhatsAppLink("bespoke")} target="_blank" rel="noopener noreferrer">
                      Bespoke enquiry
                    </a>
                  </Button>
                </div>
              </Reveal>

              <Reveal className="grid gap-4 sm:grid-cols-2">
                <InfoCard icon={<Phone className="size-5" />} title="Call">
                  <a href={`tel:${contact.phoneHref}`} className="hover:text-primary">
                    {contact.phoneDisplay}
                  </a>
                </InfoCard>
                <InfoCard icon={<Mail className="size-5" />} title="Email">
                  <a href={`mailto:${contact.email}`} className="break-all hover:text-primary">
                    {contact.email}
                  </a>
                </InfoCard>
                <InfoCard icon={<MapPin className="size-5" />} title="Boutique">
                  {address.line1}, {address.line2}
                  <br />
                  {address.city}, {address.state} {address.postalCode}
                </InfoCard>
                <InfoCard icon={<Clock className="size-5" />} title="Hours">
                  {hours.map((h) => (
                    <span key={h.day} className="block">
                      <span className="text-foreground">{h.day}:</span> {h.time}
                    </span>
                  ))}
                </InfoCard>
              </Reveal>

              <Reveal className="flex flex-wrap items-center gap-3">
                <span className="font-sans text-[0.7rem] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                  Follow
                </span>
                {socials.map(({ href, label, Icon }) => (
                  <Link
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex size-10 items-center justify-center rounded-full border border-border text-foreground/70 transition-colors hover:border-gold hover:text-primary"
                  >
                    <Icon className="size-4" />
                  </Link>
                ))}
                <a
                  href={getWhatsAppLink("enquiry")}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex size-10 items-center justify-center rounded-full border border-border text-foreground/70 transition-colors hover:border-gold hover:text-primary"
                >
                  <WhatsAppIcon className="size-4" />
                </a>
              </Reveal>
            </div>

            <Reveal direction="left" className="overflow-hidden rounded-sm border border-border shadow-soft">
              <iframe
                title={`Map showing ${siteConfig.name}`}
                src={address.mapEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[440px] w-full"
                allowFullScreen
              />
            </Reveal>
          </div>
        </Container>
      </Section>

      <Faq />
      <FaqJsonLd />

      <div className="pb-4" aria-hidden />
    </>
  );
}

function InfoCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-sm border border-border bg-card p-5">
      <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
        {icon}
      </span>
      <h3 className="mt-3 font-display text-lg font-medium">{title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{children}</p>
    </div>
  );
}
