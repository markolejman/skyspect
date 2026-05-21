"use client";

import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/ui/animated-section";
import Image from "next/image";

export function Hero() {
  const handleCTAClick = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-16"
      aria-labelledby="hero-heading"
    >
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full" aria-hidden="true">
        <Image
          src="/hero-image.webp"
          alt=""
          fill
          className="object-cover"
          priority

          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimatedSection animateOnMount>
          <h1
            id="hero-heading"
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-tight"
          >
            SkySpect
          </h1>
        </AnimatedSection>

        <AnimatedSection animateOnMount delay={100}>
          <p className="mt-6 text-lg sm:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            Professionella drönarinspektioner för tak, byggnader och infrastruktur.
            Vi levererar detaljerade flygundersökningar med den senaste tekniken
            och ger dig omfattande insikter från ovan.
          </p>
        </AnimatedSection>

        <AnimatedSection animateOnMount delay={200}>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              onClick={handleCTAClick}
              className="w-full sm:w-auto px-8 py-6 text-base font-medium bg-white text-black hover:bg-white/90 border-2 border-white transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
            >
              Begär Gratis Offert
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                const servicesSection = document.getElementById("services");
                if (servicesSection) {
                  servicesSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }
              }}
              className="w-full sm:w-auto px-8 py-6 text-base font-medium bg-transparent text-white border-2 border-white hover:bg-white hover:text-black transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
            >
              Våra Tjänster
            </Button>
          </div>
        </AnimatedSection>

        <AnimatedSection animateOnMount delay={300}>
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
            <div className="text-center">
              <p className="text-3xl sm:text-4xl font-bold text-white">500+</p>
              <p className="mt-1 text-sm text-white/80">Inspektioner</p>
            </div>
            <div className="text-center">
              <p className="text-3xl sm:text-4xl font-bold text-white">99%</p>
              <p className="mt-1 text-sm text-white/80">Precision</p>
            </div>
            <div className="text-center">
              <p className="text-3xl sm:text-4xl font-bold text-white">24h</p>
              <p className="mt-1 text-sm text-white/80">Leverans</p>
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 animate-bounce z-20">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-white/80"
          aria-hidden="true"
        >
          <path d="M12 5v14" />
          <path d="m19 12-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
