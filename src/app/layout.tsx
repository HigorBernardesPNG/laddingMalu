import type { Metadata } from "next";

import { siteConfig } from "@/config/site";

import "@/styles/globals.scss";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Advogada Maria Luiza Munhoz | Direito Civil e Consultoria",
    template: "%s | Maria Luiza Munhoz",
  },
  description:
    "Atendimento jurídico responsável e personalizado em Direito Civil, Direito de Família, Consumidor, Trabalhista e Direito Digital. Atendimento online em todo o Brasil.",
  applicationName: "Maria Luiza Munhoz Advocacia",
  authors: [{ name: "Maria Luiza Munhoz" }],
  creator: "Maria Luiza Munhoz",
  publisher: "Maria Luiza Munhoz Advocacia",
  category: "serviços jurídicos",
  keywords: [
    "advogada",
    "Maria Luiza Munhoz",
    "direito civil",
    "direito de família",
    "direito do consumidor",
    "direito trabalhista",
    "direito digital",
    "LGPD",
    "consultoria jurídica",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    title: "Advogada Maria Luiza Munhoz",
    description: "Clareza jurídica para decisões importantes. Atendimento online em todo o Brasil.",
    images: [
      {
        url: "/images/banner.jpg",
        width: 280,
        height: 280,
        alt: "Maria Luiza Munhoz Advocacia",
      },
    ],
    siteName: siteConfig.name,
    locale: "pt_BR",
  },
  twitter: {
    card: "summary",
    title: "Advogada Maria Luiza Munhoz",
    description: "Clareza jurídica para decisões importantes.",
    images: ["/images/banner.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
