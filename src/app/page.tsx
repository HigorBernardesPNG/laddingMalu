import AreasSection from "@/components/AreasSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import { siteConfig } from "@/config/site";

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: `${siteConfig.name} - Advocacia`,
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/banner.jpg`,
    telephone: siteConfig.phone.international,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location.city,
      addressRegion: siteConfig.location.state,
      addressCountry: siteConfig.location.country,
    },
    sameAs: [siteConfig.social.instagram, siteConfig.social.linkedin],
    areaServed: "Brasil",
    description:
      "Atendimento jurídico em direito civil, família e consultoria preventiva.",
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
