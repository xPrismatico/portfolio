import type { Metadata, Viewport } from "next";
import { Montserrat, JetBrains_Mono } from "next/font/google";
import AppProviders from "@/components/providers/AppProviders";
import Navbar from "@/components/layout/Navbar";
import ColorVisionFilters from "@/components/ui/ColorVisionFilters";
import ScrollProgress from "@/components/ui/ScrollProgress";
import PageIntro from "@/components/ui/PageIntro";
import SiteStarfield from "@/components/ui/SiteStarfield";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  preload: true,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#090e1a" },
  ],
};

export const metadata: Metadata = {
  title: "Samuel Fuentes | Ing. Software & Fullstack",
  description:
    "Portafolio profesional de Samuel Fuentes Ávila — Ingeniero de Software Fullstack, Diseño UI/UX y Analista de Datos. Explora proyectos en producción, experiencia, habilidades y formación.",
  metadataBase: new URL("https://samuel-fuentes.vercel.app"),
  openGraph: {
    title: "Samuel Fuentes | Ing. Software Fullstack",
    description:
      "Ingeniero de Software Fullstack, Diseño UI/UX y Análisis de Datos. Explora proyectos en producción, experiencia, habilidades y formación.",
    url: "https://samuel-fuentes.vercel.app",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Samuel Fuentes Ávila — Ingeniero de Software Fullstack",
      },
    ],
    locale: "es_CL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Samuel Fuentes | Ingeniero de Software Fullstack",
    description:
      "Portafolio profesional de Samuel Fuentes. Desarrollador Fullstack, Diseño UI/UX y Análisis de Datos.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      data-text-scale="normal"
      data-color-vision="none"
      data-contrast="normal"
      suppressHydrationWarning
    >
      <body
        className={`${montserrat.variable} ${jetbrainsMono.variable} antialiased min-h-dvh bg-background text-foreground font-sans`}
      >
        <AppProviders>
          <ColorVisionFilters />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-xl focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg"
          >
            Saltar al contenido principal
          </a>
          <PageIntro />
          <ScrollProgress />
          <SiteStarfield />
          <Navbar />
          <div className="color-vision-target relative z-10 flex min-h-dvh flex-col">
            <main id="main-content" className="flex-grow pt-16">
              {children}
            </main>
          </div>
        </AppProviders>
      </body>
    </html>
  );
}
