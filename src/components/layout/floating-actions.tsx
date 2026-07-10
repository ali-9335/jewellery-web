"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Phone } from "lucide-react";

import { siteConfig, whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/icons";

export function FloatingActions() {
  const [showTop, setShowTop] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="fixed bottom-20 right-4 z-40 flex flex-col items-center gap-3 sm:bottom-6 sm:right-6">
        <AnimatePresence>
          {showTop ? (
            <motion.button
              key="top"
              type="button"
              aria-label="Back to top"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="flex size-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-soft transition-colors hover:border-gold hover:text-primary"
            >
              <ArrowUp className="size-5" />
            </motion.button>
          ) : null}
        </AnimatePresence>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="group relative flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-card transition-transform hover:-translate-y-0.5"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.5s]" />
          <WhatsAppIcon className="relative size-7" />
        </a>
      </div>

      {/* Mobile-only sticky Call Now bar */}
      <a
        href={`tel:${siteConfig.contact.phoneHref}`}
        className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-center gap-2 bg-primary py-3 font-sans text-[0.78rem] font-medium uppercase tracking-[0.16em] text-primary-foreground sm:hidden"
      >
        <Phone className="size-4" />
        Call — {siteConfig.contact.phoneDisplay}
      </a>
    </>
  );
}
