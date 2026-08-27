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
    "Atendimento jurídico especializado em direito civil, família e consultoria preventiva. Agende sua consulta.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    title: "Advogada Maria Luiza Munhoz",
    description:
      "Consultoria e atendimento jurídico com orientação segura e objetiva.",
    images: [
      {
        url: "/images/banner.jpg",
        width: 280,
        height: 280,
        alt: "Marca Maria Luiza Munhoz",
      },
    ],
    siteName: siteConfig.name,
    locale: "pt_BR",
  },
  twitter: { card: "summary" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
