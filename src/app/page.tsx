import { Hero } from "@/components/sections/hero";
import { TrustStrip } from "@/components/sections/trust-strip";
import { Intro } from "@/components/sections/intro";
import { Collections } from "@/components/sections/collections";
import { Signature } from "@/components/sections/signature";
import { Craftsmanship } from "@/components/sections/craftsmanship";
import { Occasions } from "@/components/sections/occasions";
import { Testimonials } from "@/components/sections/testimonials";
import { Cta } from "@/components/sections/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Intro />
      <Collections />
      <Signature />
      <Craftsmanship />
      <Occasions />
      <Testimonials />
      <Cta
        overline="Visit Our Boutique"
        title="Find the piece that finds you"
        subtitle="Book a private viewing and let our consultants help you discover — or design — something truly yours."
        topic="appointment"
        primaryLabel="Book a Private Viewing"
      />
    </>
  );
}
