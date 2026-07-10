import { stats } from "@/config/content";
import { Container } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/animations/reveal";

export function Stats() {
  return (
    <section className="border-y border-border bg-secondary/40 py-16 sm:py-20">
      <Container>
        <RevealGroup className="grid grid-cols-2 gap-y-10 text-center lg:grid-cols-4">
          {stats.map((s, i) => (
            <RevealItem
              key={s.label}
              className={i < stats.length - 1 ? "lg:border-r lg:border-border" : ""}
            >
              <p className="font-display text-5xl font-medium text-primary sm:text-6xl">{s.value}</p>
              <p className="mt-3 font-sans text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                {s.label}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
