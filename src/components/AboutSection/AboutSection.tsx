import Image from "next/image";

import { aboutMobileText, aboutParagraphs } from "@/content/landing-page";

import styles from "./AboutSection.module.scss";

export function AboutSection() {
  return (
    <section id="sobre" className={styles.section}>
      <div className={styles.content}>
        <div className={styles.portraitFrame}>
          <Image
            className={styles.portrait}
            src="/images/segundaFotoDaProfissional.png"
            alt="Maria Luiza Munhoz em retrato profissional"
            width={519}
            height={770}
          />
        </div>

        <div className={styles.biography}>
          <h2>
            Sobre <span>Maria Luiza</span>
          </h2>

          <div className={styles.desktopDescription}>
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className={styles.mobileDescription}>{aboutMobileText}</p>
        </div>
      </div>
    </section>
  );
}
