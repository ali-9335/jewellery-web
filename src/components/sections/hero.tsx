"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BadgeCheck, Star } from "lucide-react";

import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { DiamondMark } from "@/components/ui/icons";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section
      id="home"
      className="bg-paper relative overflow-hidden pt-32 pb-20 sm:pt-40 lg:pt-44 lg:pb-28"
    >
      {/* Decorative gold rings */}
      <div className="pointer-events-none absolute -right-32 -top-24 size-96 rounded-full border border-gold/20" aria-hidden />
      <div className="pointer-events-none absolute -left-40 bottom-0 size-96 rounded-full border border-gold/10" aria-hidden />

      <div className="container relative mx-auto">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          {/* Copy */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
              className="flex items-center gap-3 font-sans text-[0.7rem] font-medium uppercase tracking-luxe text-accent"
            >
              <DiamondMark className="size-3 text-gold" />
              Est. {siteConfig.meta.foundedYear} · {siteConfig.address.city}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.08 }}
              className="mt-6 font-display text-5xl font-medium leading-[1.02] text-foreground sm:text-6xl lg:text-7xl"
            >
              Jewellery as
              <br />
              <span className="italic text-primary">timeless</span> as your
              <br />
              <span className="text-gold-sheen">story</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.16 }}
              className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              Handcrafted, hallmarked and made to be treasured. Discover bridal, diamond and
              heritage gold jewellery from a house trusted for over three decades.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.24 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Button asChild size="lg">
                <Link href="/collections">Explore Collections</Link>
              </Button>
              <WhatsAppButton topic="appointment" variant="outlineGold" size="lg" showIcon={false}>
                Book a Private Viewing
              </WhatsAppButton>
            </motion.div>

            {/* Trust row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border pt-7"
            >
              <span className="flex items-center gap-2 text-sm text-foreground/80">
                <BadgeCheck className="size-4 text-gold" />
                {siteConfig.meta.hallmark}
              </span>
              <span className="flex items-center gap-2 text-sm text-foreground/80">
                <Star className="size-4 fill-gold text-gold" />
                {siteConfig.meta.rating} · {siteConfig.meta.reviewCount}+ reviews
              </span>
            </motion.div>
          </div>

          {/* Arch image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            {/* Gold arch frame behind */}
            <div className="arch absolute -inset-3 border border-gold/40" aria-hidden />
            <div className="arch relative aspect-[4/5] overflow-hidden shadow-card">
              <Image
                src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=78"
                alt="A model wearing a handcrafted bridal jewellery set"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>

            {/* Floating certified card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-sm border border-gold/30 bg-card px-5 py-4 shadow-card sm:-left-6"
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <BadgeCheck className="size-5" />
              </span>
              <div>
                <p className="font-display text-lg font-semibold leading-none">Certified</p>
                <p className="mt-1 font-sans text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground">
                  Gold &amp; Diamonds
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
