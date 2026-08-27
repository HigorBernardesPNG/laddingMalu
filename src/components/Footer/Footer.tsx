import InstagramIcon from "@/assets/icons/instagram.svg";
import LinkedinIcon from "@/assets/icons/linkedin.svg";
import { Brand } from "@/components/Brand";
import { siteConfig } from "@/config/site";

import styles from "./Footer.module.scss";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.mainContent}>
        <div className={styles.brandColumn}>
          <Brand className={styles.brand} inverted />
          <div className={styles.socialLinks} aria-label="Redes sociais">
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Maria Luiza Munhoz"
            >
              <InstagramIcon aria-hidden="true" focusable="false" />
            </a>
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn de Maria Luiza Munhoz"
            >
              <LinkedinIcon aria-hidden="true" focusable="false" />
            </a>
          </div>
        </div>

        <address className={styles.contactDetails}>
          <a href={`mailto:${siteConfig.secondaryEmail}`}>
            {siteConfig.secondaryEmail}
          </a>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <p>Atendimento online em todo o Brasil</p>
        </address>

        <p className={styles.disclaimer}>
          Este site tem caráter exclusivamente informativo e não configura
          publicidade ou promessa de resultado, conforme o Código de Ética da
          OAB.
        </p>
      </div>

      <div className={styles.bottomBar}>
        <p>© {currentYear} Maria Luiza Munhoz — Todos os direitos reservados.</p>
        <p className={styles.signature}>Desenvolvido com propósito e ética.</p>
      </div>
    </footer>
  );
}
