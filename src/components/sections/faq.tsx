"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AnimatedSection } from "@/components/ui/animated-section";

const faqs = [
  {
    question: "Vilka typer av fastigheter kan ni inspektera?",
    answer:
      "Vi inspekterar ett brett utbud av fastigheter inklusive bostadshus, kommersiella byggnader, industrianläggningar, byggarbetsplatser, broar, torn och annan infrastruktur. Våra drönare kan säkert nå områden som är svåra eller farliga för traditionella inspektioner.",
  },
  {
    question: "Hur lång tid tar en typisk inspektion?",
    answer:
      "De flesta takinspektioner för bostäder tar 30-45 minuter på plats. Större kommersiella fastigheter eller infrastruktur kan ta 1-3 timmar beroende på omfattningen. Vi ger en tidsuppskattning under konsultationen.",
  },
  {
    question: "Vad får jag efter inspektionen?",
    answer:
      "Du får en omfattande rapport med högupplösta bilder, kommenterade foton som belyser eventuella problem, värmebilder (om tillämpligt) och detaljerade skriftliga observationer med rekommendationer. Rapporter levereras vanligtvis inom 24-48 timmar.",
  },
  {
    question: "Är era drönarpiloter certifierade?",
    answer:
      "Ja, alla våra piloter är certifierade och har fullständig ansvarsförsäkring. Vi följer alla regler och föreskrifter gällande drönaroperationer och skaffar alla nödvändiga tillstånd för varje uppdrag.",
  },
  {
    question: "Vilka väderförhållanden krävs för en inspektion?",
    answer:
      "Vi flyger vid klart till halvklart väder med vindar under 10 m/s och utan nederbörd. Om vädret är olämpligt på ditt bokade datum, ombokar vi utan extra kostnad.",
  },
  {
    question: "Vad kostar en drönarinspektion?",
    answer:
      "Priset varierar beroende på fastighetsstorlek, plats och specifika krav. Takinspektioner för bostäder börjar vanligtvis på 1 500-3 000 kr. Kommersiella inspektioner offereras per projekt. Kontakta oss för en gratis offert anpassad efter dina behov.",
  },
  {
    question: "Kan drönarinspektioner användas för försäkringsärenden?",
    answer:
      "Absolut. Våra detaljerade rapporter och högupplösta bilder används ofta för att stödja försäkringsärenden vid stormskador, slitagebedömning och andra fastighetsproblem. Vi kan tillhandahålla dokumentation formaterad för försäkringsinlämningar.",
  },
  {
    question: "Hur förbereder jag mig för en inspektion?",
    answer:
      "Se till att vi har tillgång till fastigheten och meddela oss om eventuella specifika problemområden. Ta bort eventuella hinder i det omedelbara start- och landningsområdet om möjligt. Vi tar hand om all teknisk förberedelse och flygplanering.",
  },
];

export function FAQ() {
  return (
    <section
      id="faq"
      className="py-24 sm:py-32 bg-diamond"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center">
            <h2
              id="faq-heading"
              className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground"
            >
              Vanliga Frågor
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Hitta svar på vanliga frågor om våra drönarinspektionstjänster.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={150}>
          <Accordion
            className="mt-12 space-y-4"
          >
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-background border border-border px-6 data-[state=open]:border-foreground transition-colors"
              >
                <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </AnimatedSection>
      </div>
    </section>
  );
}
