import { process } from "@/config/content";
import { Section, Container, SectionHeader } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/animations/reveal";

export function Process() {
  return (
    <Section className="bg-paper">
      <Container>
        <SectionHeader
          overline="The Bespoke Journey"
          title="From your imagination to an heirloom"
          subtitle="Creating a one-of-a-kind piece is a collaboration. Here's how we bring your vision to life."
        />

        <RevealGroup className="mt-16 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {process.map((p) => (
            <RevealItem
              key={p.step}
              className="group relative bg-background p-8 transition-colors duration-300 hover:bg-secondary/50"
            >
              <span className="font-display text-5xl font-semibold text-gold/30">{p.step}</span>
              <h3 className="mt-4 font-display text-2xl font-medium">{p.title}</h3>
              <span className="mt-3 block h-px w-8 bg-gold/50" aria-hidden />
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
