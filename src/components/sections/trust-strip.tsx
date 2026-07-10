import { BadgeCheck, Gem, RefreshCw, Truck } from "lucide-react";

import { Container } from "@/components/ui/section";

const items = [
  { icon: BadgeCheck, label: "BIS Hallmarked Gold" },
  { icon: Gem, label: "Certified Diamonds" },
  { icon: RefreshCw, label: "Lifetime Exchange" },
  { icon: Truck, label: "Insured Delivery" },
];

export function TrustStrip() {
  return (
    <section className="border-y border-border bg-primary text-primary-foreground">
      <Container>
        <ul className="grid grid-cols-2 divide-x divide-white/10 py-6 sm:grid-cols-4">
          {items.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center justify-center gap-3 px-3 py-2 text-center">
              <Icon className="size-5 shrink-0 text-accent" />
              <span className="font-sans text-[0.72rem] font-medium uppercase tracking-[0.14em] text-primary-foreground/90 sm:text-xs">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
