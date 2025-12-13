'use client';
import Link from 'next/link';
import styles from './AreasSection.module.scss';
import Image from 'next/image';
import { useEffect } from 'react';
import { animateOnView } from '../../lib/fade-in-up';

export default function AreasSectionDesktop() {
   useEffect(() => {
  return animateOnView({
    selector: '[data-animate="hero"]',
    animationClass: styles.animationViewer,
    threshold: 0.2,
    // once: true, // opcional
  });
}, []);

  return (
    <section className={styles.hero}>

      <div className={styles.container_estatua} aria-hidden="true" />
      {/* <div className={styles.container_estatua}>
          <Image
            src="/images/estatuaJustica.svg"
            alt="Logo da advogada Maria Luiza Munhoz"
            fill
            className={styles.estatuaJustica}
            priority
          />
      </div> */}

      <div>
        <div className={styles.container__titulos}>
            <h1 data-animate="hero"  className={styles.heroTitle}>
              Soluções jurídicas práticas e eficazes
            </h1>
            <p data-animate="hero"  className={styles.heroTitle}>
              Serviços completos com foco no melhor resultado para você.
            </p>
          </div>

        <div className={styles.container__areasAtuacao}>
          
          <h2 data-animate="hero"  className={styles.heroTitle}>Áreas de atuação</h2>
          <div className={styles.container__sobre}>

            <div className={styles.container__areas}>
              <Image
                src="/images/direitoCivil.svg"
                alt="Icone do direito civil"
                width={429}
                height={201}
                className={styles.icon__areas}
                priority
              />
              <h1>Direito Civil</h1>
              <p>Contratos, cobranças, indenizações e outras demandas patrimoniais.</p>
            </div>
            <div className={styles.container__areas}>
              <Image
                src="/images/direitoDigitalELGPD.svg"
                alt="Icone do direito digital"
                width={429}
                height={201}
                className={styles.icon__areas}
                priority
              />
              <h1>Direito Digital e LGPD</h1>
              <p>Proteção de dados e consultoria sobre privacidade digital.</p>
            </div>
            <div className={styles.container__areas}>
              <Image
                src="/images/direitoTrabalhista.svg"
                alt="Icone do direito trabalhista"
                width={429}
                height={201}
                className={styles.icon__areas}
                priority
              />
              <h1>Direito Trabalhista</h1>
              <p>Ações de vínculo, verbas rescisórias, horas extras e acidentes de trabalho.</p>
            </div>
            <div className={styles.container__areas}>
              <Image
                src="/images/direitoDoConsumidor.svg"
                alt="Icone do direito do consumidor"
                width={429}
                height={201}
                className={styles.icon__areas}
                priority
              />
              <h1>Direito do Consumidor</h1>
              <p>Defesa em compras com defeito, cobranças indevidas e serviços mal prestados.</p>
            </div>
          </div>
          
        </div>

         <Link href="#contatoSection" className={styles.container_btn}>
          <button className={styles.ctaButton}>
            Saiba mais
          </button>
        </Link>
      </div>

    </section>
  );
}
