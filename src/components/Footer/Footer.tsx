import Image from "next/image";

import styles from "./Footer.module.scss";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <p className={styles.copyright}>
          © {currentYear} Maria Luiza Munhoz — Todos os direitos reservados.
        </p>

        <div className={styles.legalInformation}>
          <Image
            src="/images/logoComEscritaFooter.svg"
            alt="Maria Luiza Munhoz"
            width={240}
            height={40}
          />
          <p className={styles.disclaimer}>
            Este site tem caráter exclusivamente informativo e não configura
            publicidade ou promessa de resultado, conforme o Código de Ética da
            OAB.
          </p>
        </div>
      </div>
    </footer>
  );
}
