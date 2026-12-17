import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/data/site";
import { getGlobalJsonLd } from "@/lib/schema";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  robots: allowIndexing
    ? { index: true, follow: true }
    : { index: false, follow: false },
  title: {
    default: "Gabriel Locher — O Novo Crooner Brasileiro | Cantor e Banda para Eventos",
    template: "%s | Gabriel Locher",
  },
  description:
    "Cantor e banda para casamentos, eventos corporativos, aniversários adultos e bodas em todo o Brasil. Clássicos elegantes do receptivo à pista em 4 formatos.",
  keywords: [
    "Gabriel Locher",
    "O Novo Crooner Brasileiro",
    "cantor para casamento",
    "banda para casamento",
    "cantor para evento corporativo",
    "banda para festa corporativa",
    "crooner brasileiro",
    "música para bodas e aniversários",
  ],
  openGraph: {
    type: "website",
    locale: SITE_CONFIG.locale,
    url: SITE_CONFIG.url,
    siteName: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    title: "Gabriel Locher — O Novo Crooner Brasileiro",
    description:
      "Clássicos elegantes que começam leves no receptivo e evoluem até a pista de dança. Atendemos todo o Brasil.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gabriel Locher — O Novo Crooner Brasileiro",
    description:
      "Cantor e banda para casamentos, eventos corporativos, aniversários adultos e bodas em todo o Brasil.",
  },
  alternates: {
    canonical: SITE_CONFIG.url,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const globalSchema = getGlobalJsonLd();

  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${jakarta.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalSchema) }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-ivory text-ink">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
