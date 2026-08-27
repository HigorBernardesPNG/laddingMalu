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
        </div>

        <address className={styles.contactDetails}>
          <a href={`mailto:${siteConfig.secondaryEmail}`}>
            <span aria-hidden="true">✉</span>
            {siteConfig.secondaryEmail}
          </a>
          <a href={`mailto:${siteConfig.email}`}>
            <span aria-hidden="true">✉</span>
            {siteConfig.email}
          </a>
          <p>
            <span aria-hidden="true">⌖</span>
            Atendimento online em todo o Brasil
          </p>
        </address>

        <p className={styles.disclaimer}>
          Este site tem caráter exclusivamente informativo e não configura
          publicidade ou promessa de resultado, conforme o Código de Ética da OAB.
        </p>
      </div>

      <div className={styles.bottomBar}>
        <p>© {currentYear} Maria Luiza Munhoz — Todos os direitos reservados.</p>
        <p className={styles.signature}>Desenvolvido com propósito e ética.</p>
      </div>
    </footer>
  );
}
