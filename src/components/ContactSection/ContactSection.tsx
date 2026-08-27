import { ContactLink } from "@/components/ContactLink";
import { whatsappUrl } from "@/config/site";
import { contactText } from "@/content/landing-page";

import styles from "./ContactSection.module.scss";

export function ContactSection() {
  return (
    <section id="contato" className={styles.section}>
      <div className={styles.content}>
        <div className={styles.contactPrompt}>
          <h2>
            Seu caso merece uma orientação <span>segura e estratégica.</span>
          </h2>
          <p>{contactText}</p>
        </div>

        <div className={styles.contactAction}>
          <ContactLink
            className={styles.contactLink}
            href={whatsappUrl}
            external
          >
            Solicitar atendimento pelo WhatsApp
          </ContactLink>
          <p className={styles.serviceArea}>
            <span aria-hidden="true">⌖</span> Atendimento online em todo o Brasil
          </p>
        </div>
      </div>
    </section>
  );
}
