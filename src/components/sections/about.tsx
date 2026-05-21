"use client";

import { AnimatedSection } from "@/components/ui/animated-section";

const features = [
  {
    title: "Certifierade & Försäkrade",
    description: "Certifierade piloter med fullständig ansvarsförsäkring för din trygghet.",
  },
  {
    title: "Avancerad Teknik",
    description: "Senaste drönartekniken med 4K-kameror, värmekamera och precisions-GPS.",
  },
  {
    title: "Detaljerade Rapporter",
    description: "Omfattande inspektionsrapporter med kommenterade bilder och konkreta rekommendationer.",
  },
  {
    title: "Snabb Leverans",
    description: "De flesta rapporter levereras inom 24-48 timmar efter inspektionen.",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="py-24 sm:py-32 bg-background"
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection>
            <div>
              <h2
                id="about-heading"
                className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground"
              >
                Om Skyspect
              </h2>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Skyspect är ett professionellt drönarinspektionsföretag som erbjuder 
                säkra, precisa och effektiva flyginspektioner. Vi hjälper fastighetsägare, 
                entreprenörer och försäkringsbolag att fatta välgrundade beslut med 
                detaljerad visuell data från ovan.
              </p>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                Vårt team av certifierade drönarpiloter kombinerar många års erfarenhet 
                med toppmodern utrustning för att leverera enastående resultat. Vi tror 
                på kraften i flygperspektiv för att avslöja insikter som traditionella 
                inspektioner helt enkelt inte kan ge.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={150}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="p-6 bg-diamond border border-border"
                >
                  <h3 className="font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
