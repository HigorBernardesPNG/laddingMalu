import AboutSection from "@/components/AboutSection";
import AreasSection from "@/components/AreasSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import { siteConfig } from "@/config/site";
import { practiceAreas } from "@/content/landing-page";

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: `${siteConfig.name} - Advocacia`,
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/banner.jpg`,
    image: `${siteConfig.url}/images/banner.jpg`,
    telephone: siteConfig.phone.international,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location.city,
      addressRegion: siteConfig.location.state,
      addressCountry: siteConfig.location.country,
    },
    sameAs: [siteConfig.social.instagram, siteConfig.social.linkedin],
    areaServed: {
      "@type": "Country",
      name: "Brasil",
    },
    knowsAbout: practiceAreas.map((area) => area.title),
    description:
      "Atendimento jurídico responsável e personalizado em Direito Civil, Família, Consumidor, Trabalhista e Direito Digital.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header />

      <main>
        <HeroSection />
        <AreasSection />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
