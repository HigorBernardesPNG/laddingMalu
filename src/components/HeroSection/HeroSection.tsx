import Image from "next/image";

import { ContactLink } from "@/components/ContactLink";
import { whatsappUrl } from "@/config/site";

import styles from "./HeroSection.module.scss";

export function HeroSection() {
  return (
    <section id="inicio" className={styles.section}>
      <div className={styles.content}>
        <div className={styles.introduction}>
          <h1 className={styles.title}>
            Clareza jurídica para <span>decisões</span> importantes.
          </h1>
          <p className={styles.subtitle}>
            Atuação responsável, técnica e personalizada.
          </p>

          <ContactLink
            className={styles.contactLink}
            href={whatsappUrl}
            external
          >
            Solicitar atendimento
          </ContactLink>
        </div>

        <div className={styles.portraitWrapper}>
          <Image
            className={styles.portrait}
            src="/images/fotoDaProfissional.svg"
            alt="Maria Luiza Munhoz em retrato profissional"
            width={519}
            height={770}
            priority
          />
        </div>
      </div>
    </section>
  );
}
