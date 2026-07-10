import Link from "next/link";
import { Clock, Facebook, Instagram, Mail, MapPin, Phone, Youtube } from "lucide-react";

import { siteConfig } from "@/config/site";
import { Logo } from "@/components/layout/logo";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { Divider } from "@/components/ui/divider";

const socialLinks = [
  { href: siteConfig.social.instagram, label: "Instagram", Icon: Instagram },
  { href: siteConfig.social.facebook, label: "Facebook", Icon: Facebook },
  { href: siteConfig.social.youtube, label: "YouTube", Icon: Youtube },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border bg-secondary/50">
      {/* Centred sign-off */}
      <div className="container mx-auto pt-16 text-center">
        <Logo align="center" className="items-center" />
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
          {siteConfig.description}
        </p>
        <Divider className="my-8" />
      </div>

      <div className="container mx-auto pb-14">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Visit */}
          <div>
            <h3 className="font-display text-lg font-medium">Visit the boutique</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
                <span>
                  {siteConfig.address.line1}, {siteConfig.address.line2},{" "}
                  {siteConfig.address.city}, {siteConfig.address.state}{" "}
                  {siteConfig.address.postalCode}
                </span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-lg font-medium">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>
                <a href={`tel:${siteConfig.contact.phoneHref}`} className="flex items-center gap-3 hover:text-primary">
                  <Phone className="size-4 shrink-0 text-gold" />
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 hover:text-primary">
                  <Mail className="size-4 shrink-0 text-gold" />
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-display text-lg font-medium">Hours</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {siteConfig.hours.map((h) => (
                <li key={h.day} className="flex items-start gap-3">
                  <Clock className="mt-0.5 size-4 shrink-0 text-gold" />
                  <span>
                    <span className="block text-foreground">{h.day}</span>
                    {h.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore + CTA */}
          <div>
            <h3 className="font-display text-lg font-medium">Explore</h3>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-muted-foreground transition-colors hover:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <WhatsAppButton topic="appointment" size="sm">
                Book a Visit
              </WhatsAppButton>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-border pt-8 sm:flex-row">
          <p className="text-center text-xs text-muted-foreground sm:text-left">
            © {year} {siteConfig.name}. {siteConfig.meta.hallmark}. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {socialLinks.map(({ href, label, Icon }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex size-9 items-center justify-center rounded-full border border-border text-foreground/70 transition-colors hover:border-gold hover:text-primary"
              >
                <Icon className="size-4" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
