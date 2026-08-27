import Logo from "@/assets/icons/logoHeroSection.svg";
import { ContactLink } from "@/components/ContactLink";

import styles from "./HeroSection.module.scss";

export function HeroSection() {
  return (
    <section id="inicio" className={styles.section}>
      <div className={styles.content}>
        <Logo
          aria-label="Maria Luiza Munhoz, advogada, OAB/SP 508.008"
          className={styles.logo}
          role="img"
        />

        <div>
          <h1 className={styles.title}>
            Advocacia objetiva, personalizada e eficiente
          </h1>
          <p className={styles.subtitle}>
            Atendimento jurídico em diversas áreas, com foco na solução e no
            rigor técnico
          </p>
        </div>

        <ContactLink className={styles.contactLink} href="#contato">
          Solicitar consulta
        </ContactLink>
      </div>
    </section>
  );
}
