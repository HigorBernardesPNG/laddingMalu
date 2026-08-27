import Image from "next/image";

import InstagramIcon from "@/assets/icons/instagram.svg";
import LinkedinIcon from "@/assets/icons/linkedin.svg";
import { siteConfig } from "@/config/site";

import styles from "./Footer.module.scss";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <div className={styles.brandColumn}>
          <Image
            src="/images/logoComEscritaFooter.svg"
            alt="Maria Luiza Munhoz, advogada, OAB/SP 508.008"
            width={321}
            height={47}
          />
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

        <div className={styles.legalInformation}>
          <p className={styles.disclaimer}>
            Este site tem caráter exclusivamente informativo e não configura
            publicidade ou promessa de resultado, conforme o Código de Ética da
            OAB.
          </p>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <p>© {currentYear} Maria Luiza Munhoz — Todos os direitos reservados.</p>
        <p>Desenvolvido com propósito e ética.</p>
      </div>
    </footer>
  );
}
