'use client';

import styles from './HeroSection.module.scss';
import LogoHero from "../../../public/images/logoHeroSection.svg";
import Link from 'next/link';
import { useEffect } from 'react';
import { animateOnView } from '../../lib/fade-in-up';

export default function HeroSection() {
  useEffect(() => {
    return animateOnView({
      selector: '[data-animate="hero"]',
      animationClass: styles.animationViewer, // precisa existir no SCSS
      threshold: 0.2,
    });
  }, []);

  return (
    <section id="heroSection" className={styles.hero}>
      <div className={styles.container}>
        <LogoHero
          alt="Logo da advogada Maria Luiza Munhoz"
          className={styles.logoHero}
        />

        <div>
          <h1 className={styles.title} data-animate="hero">
            Advocacia objetiva, personalizada e eficiente
          </h1>

          <h2 className={styles.subtitle} data-animate="hero">
            Atendimento jurídico em diversas áreas, com foco na solução e no rigor técnico
          </h2>
        </div>

        <Link href="#contatoSection">
          <button className={styles.ctaButton}>
            Solicitar consulta
          </button>
        </Link>
      </div>
    </section>
  );
}
