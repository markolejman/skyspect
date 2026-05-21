"use client";

import { AnimatedSection } from "@/components/ui/animated-section";

const services = [
  {
    title: "Takinspektioner",
    description:
      "Omfattande takinspektioner från luften för att identifiera skador, slitage och potentiella problem utan farliga manuella inspektioner.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    title: "Byggnadsundersökningar",
    description:
      "Detaljerade strukturella undersökningar av kommersiella och bostadsfastigheter med högupplösta bilder av fasader, fönster och konstruktionselement.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
        <path d="M9 22v-4h6v4" />
        <path d="M8 6h.01" />
        <path d="M16 6h.01" />
        <path d="M12 6h.01" />
        <path d="M12 10h.01" />
        <path d="M12 14h.01" />
        <path d="M16 10h.01" />
        <path d="M16 14h.01" />
        <path d="M8 10h.01" />
        <path d="M8 14h.01" />
      </svg>
    ),
  },
  {
    title: "Infrastrukturanalys",
    description:
      "Inspektera broar, torn, kraftledningar och annan infrastruktur säkert från luften med vår avancerade drönarteknik och värmekamera.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M2 20h20" />
        <path d="M5 20V8.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5V20" />
        <path d="M10 20V4.5a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 .5.5V20" />
        <path d="M16 20V10.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5V20" />
      </svg>
    ),
  },
  {
    title: "Värmekamera",
    description:
      "Identifiera värmeförluster, fuktinträngning och elektriska problem med specialiserade värmekameror monterade på våra inspektionsdrönare.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" />
      </svg>
    ),
  },
  {
    title: "Bygguppföljning",
    description:
      "Regelbunden flygdokumentation av byggarbetsplatser för att följa framsteg, säkerställa efterlevnad och upprätthålla detaljerade visuella arkiv.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
  },
  {
    title: "Akutinsatser",
    description:
      "Snabb utryckning för skadebedömning efter stormar eller katastrofer, ger snabba insikter för försäkringsärenden och reparationer.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="py-24 sm:py-32 bg-diamond"
      aria-labelledby="services-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center max-w-3xl mx-auto">
            <h2
              id="services-heading"
              className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground"
            >
              Våra Tjänster
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Professionella drönarinspektionslösningar anpassade efter dina behov.
              Vi kombinerar den senaste tekniken med expertanalys.
            </p>
          </div>
        </AnimatedSection>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <AnimatedSection key={service.title} delay={index * 100}>
              <article className="group h-full p-8 bg-background border border-border hover:border-foreground transition-colors duration-300">
                <div className="text-foreground mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
