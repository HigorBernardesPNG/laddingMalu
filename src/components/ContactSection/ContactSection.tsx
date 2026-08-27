import Image from "next/image";

import InstagramIcon from "@/assets/icons/instagram.svg";
import LinkedinIcon from "@/assets/icons/linkedin.svg";
import { ContactLink } from "@/components/ContactLink";
import { siteConfig, whatsappUrl } from "@/config/site";
import { contactText } from "@/content/landing-page";

import styles from "./ContactSection.module.scss";

export function ContactSection() {
  return (
    <section id="contato" className={styles.section}>
      <h2 className="srOnly">Entre em contato</h2>

      <div className={styles.content}>
        <div className={styles.contactPrompt}>
          <p>{contactText}</p>
          <ContactLink
            className={styles.contactLink}
            href={whatsappUrl}
            external
          >
            Solicitar atendimento
          </ContactLink>
        </div>

        <div className={styles.contactDetails}>
          <Image
            src="/images/logoComEscritaPretos.svg"
            alt="Maria Luiza Munhoz"
            width={240}
            height={180}
          />

          <address className={styles.address}>
            <a href={`tel:${siteConfig.phone.digits}`}>
              {siteConfig.phone.display}
            </a>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </address>

          <div className={styles.socialLinks} aria-label="Redes sociais">
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn de Maria Luiza Munhoz"
            >
              <LinkedinIcon
                aria-hidden="true"
                className={styles.socialIcon}
                focusable="false"
              />
            </a>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Maria Luiza Munhoz"
            >
              <InstagramIcon
                aria-hidden="true"
                className={styles.socialIcon}
                focusable="false"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
