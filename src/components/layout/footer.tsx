"use client";

import Image from "next/image";

const navLinks = [
  { href: "#services", label: "Tjänster" },
  { href: "#about", label: "Om Oss" },
  { href: "#faq", label: "Vanliga Frågor" },
  { href: "#contact", label: "Kontakt" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    
    const targetId = href.replace("#", "");
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      className="relative text-white py-16"
      role="contentinfo"
      aria-label="Sidfot"
    >
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full" aria-hidden="true">
        <Image
          src="/hero-image.webp"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-semibold">
                  Skyspect © {currentYear}
                </p>
                <p className="mt-2 text-white/70 text-sm max-w-md">
                  Professionella flygperspektiv för smartare beslut.
                </p>
              </div>
              <div className="hidden md:block">
                <Image
                  src="/SkySpect-logo-2.png"
                  alt="SkySpect logo"
                  width={160}
                  height={48}
                  className="h-12 w-auto opacity-70"
                />
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">
              Navigering
            </h3>
            <nav aria-label="Sidfot navigering">
              <ul className="space-y-3" role="list">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="text-white/70 hover:text-white transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact Info & Back to Top */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">
              Kontakt
            </h3>
            <ul className="space-y-3 text-sm text-white/70" role="list">
              <li>
                <a
                  href="mailto:info@skyspect.com"
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
                >
                  info@skyspect.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+1234567890"
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
                >
                  (123) 456-7890
                </a>
              </li>
            </ul>

            <button
              onClick={scrollToTop}
              className="mt-8 inline-flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent group"
              aria-label="Tillbaka till toppen av sidan"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="group-hover:-translate-y-1 transition-transform"
                aria-hidden="true"
              >
                <path d="m18 15-6-6-6 6" />
              </svg>
              Tillbaka upp
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/20">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white/50">
              Alla rättigheter förbehållna. Certifierade och försäkrade drönaroperationer.
            </p>
            <div className="flex items-center gap-2 md:hidden">
              <Image
                src="/SkySpect-logo-2.png"
                alt="SkySpect logo"
                width={120}
                height={36}
                className="h-9 w-auto opacity-70"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
