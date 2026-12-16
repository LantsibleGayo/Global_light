import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Architects_Daughter, Archivo, Alfa_Slab_One, Source_Sans_3 } from "next/font/google";
import { AnimationProvider } from "@/components/AnimationProvider";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import { LocalBusinessJsonLd } from "@/components/seo/local-business-json-ld";
import { site } from "@/config/site";
import "./globals.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
  preload: false,
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
  preload: true,
});

const alfaSlabOne = Alfa_Slab_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-alfa-slab",
  display: "swap",
  preload: true,
});

const architectsDaughter = Architects_Daughter({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-architects-daughter",
  display: "swap",
  preload: false,
});

const title = `${site.shortName} | Études de structures et génie civil à Lomé`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  keywords: [
    "bureau d'études",
    "génie civil",
    "structures",
    "Lomé",
    "Togo",
    "suivi de chantier",
    "contrôle technique",
    "formation génie civil",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b2a6f",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      data-scroll-behavior="smooth"
      className={`${sourceSans.variable} ${archivo.variable} ${architectsDaughter.variable} ${alfaSlabOne.variable} overflow-x-clip antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col overflow-x-clip bg-background text-foreground">
        <Script
          id="enable-reveal-css"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: 'document.documentElement.classList.add("js")',
          }}
        />
        <noscript>
          <style>{`
            [data-anim],
            [data-anim="stagger"] > *,
            [data-reveal-zoom] {
              opacity: 1 !important;
              transform: none !important;
              clip-path: none !important;
              visibility: visible !important;
            }
          `}</style>
        </noscript>
        <AnimationProvider>
          <div aria-hidden="true" className="reading-progress" />
          <a
            href="#contenu"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-navy focus:px-5 focus:py-3 focus:text-white"
          >
            Aller au contenu
          </a>
          <SiteHeader />
          <LocalBusinessJsonLd />
          {children}
          <SiteFooter />
          <WhatsAppFloat />
        </AnimationProvider>
      </body>
    </html>
  );
}
