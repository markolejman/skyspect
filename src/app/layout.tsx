import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Skyspect | Professionella Drönartjänster för Inspektion",
  description:
    "Professionella drönarinspektioner för tak, byggnader och infrastruktur. Vi levererar detaljerade flygundersökningar med den senaste tekniken.",
  keywords: [
    "drönarinspektion",
    "takinspektion",
    "flygundersökning",
    "byggnadsinspektion",
    "värmekamera",
    "drönartjänster",
  ],
  authors: [{ name: "Skyspect" }],
  openGraph: {
    title: "Skyspect | Professionella Drönartjänster för Inspektion",
    description:
      "Professionella drönarinspektioner för tak, byggnader och infrastruktur.",
    type: "website",
    locale: "sv_SE",
    siteName: "Skyspect",
  },
  twitter: {
    card: "summary_large_image",
    title: "Skyspect | Professionella Drönartjänster för Inspektion",
    description:
      "Professionella drönarinspektioner för tak, byggnader och infrastruktur.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sv"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-foreground focus:text-background"
        >
          Hoppa till huvudinnehåll
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
