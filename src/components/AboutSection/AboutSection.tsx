import Image from "next/image";

import InstagramIcon from "@/assets/icons/instagram.svg";
import LinkedinIcon from "@/assets/icons/linkedin.svg";
import { ContactLink } from "@/components/ContactLink";
import { siteConfig } from "@/config/site";
import { aboutText } from "@/content/landing-page";

import styles from "./AboutSection.module.scss";

export function AboutSection() {
  return (
    <section id="sobre" className={styles.section}>
      <h2 className="srOnly">Sobre Maria Luiza Munhoz</h2>

      <div className={styles.content}>
        <div className={styles.biography}>
          <div className={styles.identity}>
            <div className={styles.brandAndSocialLinks}>
              <Image
                src="/images/logoComEscrita.svg"
                alt="Maria Luiza Munhoz"
                width={240}
                height={72}
              />

              <div className={styles.socialLinks} aria-label="Redes sociais">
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
              </div>
            </div>

            <Image
              src="/images/escritaAdvogadaOAB.svg"
              alt="Advogada, OAB/SP 508.008"
              width={240}
              height={18}
            />
          </div>

          <p className={styles.description}>{aboutText}</p>

          <div className={styles.contactAction}>
            <ContactLink className={styles.contactLink} href="#contato">
              Agendar atendimento
            </ContactLink>
          </div>
        </div>

        <Image
          className={styles.portrait}
          src="/images/fotoDaProfissional.svg"
          alt="Maria Luiza Munhoz em retrato profissional"
          width={380}
          height={480}
        />
      </div>
    </section>
  );
}
