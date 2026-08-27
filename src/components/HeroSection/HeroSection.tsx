import Image from "next/image";

import { ContactLink } from "@/components/ContactLink";
import { whatsappUrl } from "@/config/site";

import styles from "./HeroSection.module.scss";

export function HeroSection() {
  return (
    <section id="inicio" className={styles.section}>
      <div className={styles.content}>
        <div className={styles.copy}>
          <h1 className={styles.title}>
            Clareza jurídica <br />
            para <span>decisões</span> <br />
            importantes.
          </h1>

          <p className={styles.subtitle}>
            Atuação responsável, técnica<br className={styles.desktopBreak} /> e personalizada.
          </p>

          <ContactLink className={styles.contactLink} href={whatsappUrl} external>
            Solicitar atendimento
          </ContactLink>
        </div>

        <div className={styles.portraitFrame} aria-hidden="true">
          <Image
            className={styles.portrait}
            src="/images/fotoDaProfissional.svg"
            alt=""
            width={519}
            height={770}
            priority
          />
        </div>
      </div>
    </section>
  );
}
