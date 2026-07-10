import type { Metadata } from "next";

import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/layout/page-hero";
import { Collections } from "@/components/sections/collections";
import { Signature } from "@/components/sections/signature";
import { Occasions } from "@/components/sections/occasions";
import { Cta } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Collections",
  description: `Explore the ${siteConfig.name} collections — bridal sets, BIS-hallmarked gold, certified diamonds, polki & kundan, gemstones and everyday elegance. Crafted to be treasured.`,
  alternates: { canonical: "/collections" },
};

export default function CollectionsPage() {
  return (
    <>
      <PageHero
        crumb="Collections"
        overline="Our Collections"
        title="Treasures for every occasion"
        subtitle="From bridal grandeur to everyday elegance — discover handcrafted, certified jewellery designed to last a lifetime."
        image="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=2000&q=72"
      />

      <Collections showCta={false} />
      <Signature />
      <Occasions />

      <Cta
        overline="Can't Decide?"
        title="Let us help you choose"
        subtitle="Share what you're looking for on WhatsApp and our consultants will curate a selection just for you."
        topic="catalogue"
        primaryLabel="Request the Catalogue"
      />
    </>
  );
}
