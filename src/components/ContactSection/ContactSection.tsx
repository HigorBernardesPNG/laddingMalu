import ChatIcon from "@/assets/icons/iconButton.svg";
import { ContactLink } from "@/components/ContactLink";
import { whatsappUrl } from "@/config/site";
import { contactMobileText, contactText } from "@/content/landing-page";

import styles from "./ContactSection.module.scss";

export function ContactSection() {
  return (
    <section id="contato" className={styles.section}>
      <div className={styles.card}>
        <ChatIcon
          className={styles.mobileIcon}
          aria-hidden="true"
          focusable="false"
        />

        <div className={styles.copy}>
          <h2>
            <span className={styles.desktopTitle}>
              Seu caso merece uma orientação <em>segura e estratégica.</em>
            </span>
            <span className={styles.mobileTitle}>Fale diretamente comigo.</span>
          </h2>
          <p className={styles.desktopDescription}>{contactText}</p>
          <p className={styles.mobileDescription}>{contactMobileText}</p>
        </div>

        <div className={styles.action}>
          <ContactLink
            className={styles.contactLink}
            href={whatsappUrl}
            external
          >
            <span className={styles.desktopButtonText}>
              Solicitar atendimento pelo WhatsApp
            </span>
            <span className={styles.mobileButtonText}>Falar pelo WhatsApp</span>
          </ContactLink>

          <p className={styles.serviceArea}>
            <span aria-hidden="true">⌖</span> Atendimento online em todo o Brasil
          </p>
        </div>
      </div>
    </section>
  );
}
