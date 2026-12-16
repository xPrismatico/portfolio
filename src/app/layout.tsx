import type { Metadata, Viewport } from "next";
import { Montserrat, JetBrains_Mono } from "next/font/google";
import AppProviders from "@/components/providers/AppProviders";
import Navbar from "@/components/layout/Navbar";
import ColorVisionFilters from "@/components/ui/ColorVisionFilters";
import ScrollProgress from "@/components/ui/ScrollProgress";
import ArchitecturalBackdrop from "@/components/ui/ArchitecturalBackdrop";
import SkipToContent from "@/components/ui/SkipToContent";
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
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

const SITE_URL = "https://samuel-fuentes.vercel.app";

export const metadata: Metadata = {
  title: "Samuel Fuentes | Ing. Software Fullstack, UI/UX & Datos",
  description:
    "Ingeniero de Software Fullstack especializado en sistemas web/móvil en producción, diseño UI/UX de precisión, análisis de datos e IA (Next.js, .NET, FastAPI).",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    siteName: "Samuel Fuentes — Portafolio",
    title: "Samuel Fuentes | Ing. Software Fullstack, UI/UX & Datos",
    description:
      "Sistemas web/móvil en producción, plataformas con IA y visualización de datos para ferrocarriles, logística y empresas de ingeniería.",
    url: SITE_URL,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Samuel Fuentes Ávila — Ingeniero de Software Fullstack, UI/UX y Datos",
      },
    ],
    locale: "es_CL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Samuel Fuentes | Ing. Software Fullstack, UI/UX & Datos",
    description:
      "Portafolio de ingeniería fullstack, UI/UX de precisión y visualización de datos.",
    images: [
      {
        url: "/og-image.png",
        alt: "Samuel Fuentes Ávila — Ingeniero de Software Fullstack, UI/UX y Datos",
      },
    ],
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
          <SkipToContent />
          <ScrollProgress />
          <ArchitecturalBackdrop />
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
