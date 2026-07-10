"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { Logo } from "@/components/layout/logo";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // The home hero is light ivory, so the bar can float transparently there.
  // Every other page opens with a dark emerald banner, so the navbar must be
  // solid from the top to stay legible and sit clearly above the content.
  const isHome = pathname === "/";
  const solid = scrolled || !isHome;

  // Split nav around the centred logo (desktop)
  const left = siteConfig.nav.slice(0, 3);
  const right = siteConfig.nav.slice(3);

  const linkClass = (href: string) =>
    cn(
      "relative py-1 font-sans text-[0.78rem] font-medium uppercase tracking-[0.16em] transition-colors",
      isActive(href) ? "text-primary" : "text-foreground/70 hover:text-primary",
    );

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          solid
            ? "border-b border-border bg-background/95 shadow-soft backdrop-blur-md"
            : "border-b border-transparent bg-background/40 backdrop-blur-sm",
        )}
      >
        {/* Slim utility strip (home top only) */}
        <div
          className={cn(
            "hidden overflow-hidden border-b border-border/60 transition-all duration-300 lg:block",
            solid ? "max-h-0 opacity-0" : "max-h-12 opacity-100",
          )}
        >
          <div className="container mx-auto flex h-10 items-center justify-between font-sans text-[0.68rem] uppercase tracking-[0.16em] text-muted-foreground">
            <span>{siteConfig.meta.hallmark} · {siteConfig.meta.certification}</span>
            <a href={`tel:${siteConfig.contact.phoneHref}`} className="hover:text-primary">
              {siteConfig.contact.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Main row — centred logo on desktop */}
        <nav
          aria-label="Primary"
          className="container mx-auto flex h-16 items-center justify-between gap-4 lg:grid lg:h-20 lg:grid-cols-[1fr_auto_1fr]"
        >
          {/* Left links (desktop) */}
          <ul className="hidden items-center gap-7 lg:flex">
            {left.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={linkClass(item.href)}>
                  {item.label}
                  {isActive(item.href) ? (
                    <motion.span layoutId="nav-active" className="absolute -bottom-1 left-0 h-px w-full bg-gold" />
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>

          {/* Logo (centre on desktop, left on mobile) */}
          <div className="flex justify-self-start lg:justify-self-center">
            <Logo />
          </div>

          {/* Right links + CTA (desktop) */}
          <div className="hidden items-center justify-end gap-7 lg:flex">
            <ul className="flex items-center gap-7">
              {right.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={linkClass(item.href)}>
                    {item.label}
                    {isActive(item.href) ? (
                      <motion.span layoutId="nav-active" className="absolute -bottom-1 left-0 h-px w-full bg-gold" />
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
            <WhatsAppButton topic="appointment" variant="outline" size="sm" showIcon={false}>
              Book Visit
            </WhatsAppButton>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className="inline-flex size-11 items-center justify-center rounded-sm text-foreground transition-colors hover:bg-secondary lg:hidden"
          >
            <Menu className="size-6" />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
              onClick={() => setOpen(false)}
              aria-hidden
            />
            <motion.div
              className="absolute right-0 top-0 flex h-full w-[84%] max-w-sm flex-col bg-background p-6 shadow-card"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="inline-flex size-11 items-center justify-center rounded-sm text-foreground hover:bg-secondary"
                >
                  <X className="size-6" />
                </button>
              </div>

              <ul className="mt-10 flex flex-col">
                {siteConfig.nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "block border-b border-border/70 py-4 font-display text-2xl transition-colors",
                        isActive(item.href) ? "text-primary" : "text-foreground hover:text-primary",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-col gap-3 pt-8">
                <Button asChild variant="outline">
                  <a href={`tel:${siteConfig.contact.phoneHref}`}>
                    <Phone className="size-4" />
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </Button>
                <WhatsAppButton topic="appointment" onClick={() => setOpen(false)}>
                  Book an Appointment
                </WhatsAppButton>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
