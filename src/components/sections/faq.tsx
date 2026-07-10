import { faqs } from "@/config/content";
import { getWhatsAppLink } from "@/config/site";
import { Section, Container, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function Faq() {
  return (
    <Section id="faq">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              align="left"
              overline="Good to Know"
              title="Questions, answered"
              subtitle="Everything you may want to know before you visit. For anything else, we're a message away."
            />
            <Reveal className="mt-8">
              <Button asChild variant="outline">
                <a href={getWhatsAppLink("enquiry")} target="_blank" rel="noopener noreferrer">
                  Ask on WhatsApp
                </a>
              </Button>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <Accordion type="single" collapsible defaultValue="item-0" className="border-t border-border/80">
                {faqs.map((faq, i) => (
                  <AccordionItem key={faq.question} value={`item-${i}`}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
