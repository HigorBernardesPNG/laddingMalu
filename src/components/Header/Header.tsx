import Image from "next/image";

import { ContactLink } from "@/components/ContactLink";
import { whatsappUrl } from "@/config/site";

import styles from "./Header.module.scss";

const navigationLinks = [
  { href: "#inicio", label: "Início" },
  { href: "#areas-de-atuacao", label: "Atuação" },
  { href: "#sobre", label: "Sobre" },
  { href: "#contato", label: "Contato" },
];

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.content}>
        <a href="#inicio" className={styles.brand} aria-label="Ir para o início">
          <Image
            src="/images/logoComEscritaPretos.svg"
            alt="Maria Luiza Munhoz, advogada, OAB/SP 508.008"
            width={277}
            height={189}
            priority
          />
        </a>

        <nav className={styles.desktopNavigation} aria-label="Navegação principal">
          {navigationLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <ContactLink
          className={styles.desktopContactLink}
          href={whatsappUrl}
          external
        >
          Solicitar atendimento
        </ContactLink>

        <details className={styles.mobileMenu}>
          <summary aria-label="Abrir menu de navegação">
            <span />
            <span />
            <span />
          </summary>
          <nav aria-label="Navegação no celular">
            {navigationLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              Solicitar atendimento
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
