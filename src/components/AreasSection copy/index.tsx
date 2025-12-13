'use client';
import Link from 'next/link';
import styles from './AreasSection.module.scss';
import EstatuaJustica from '../../assets/icons/estatuaJustica.svg';
import DireitoCivil from '../../assets/icons/direitoCivil.svg';
import DireitoDigital  from '../../assets/icons/direitoDigitalELGPD.svg';
import DireitoDoConsumidor  from '../../assets/icons/direitoDoConsumidor.svg';
import DireitoTrabalhista  from '../../assets/icons/direitoTrabalhista.svg';
import { useEffect } from 'react';
import { animateOnView } from '../../lib/fade-in-up';

export default function AreasSectionDesktop() {
  useEffect(() => {
    return animateOnView({
      selector: '[data-animate="heroTitle"]',
      animationClass: styles.animationViewer,
      threshold: 0.2,
    });
  }, []); 

  return (
    <section className={styles.hero}>

      <div className={styles.container_estatua}>
        <div>
          <EstatuaJustica alt="Estatua Justica" className={styles.estatuaJustica} />
        </div>
      </div>

      <div>
        <div className={styles.container__titulos}>
            <h1 data-animate="heroTitle"  className={styles.heroTitle}>
              Soluções jurídicas práticas e eficazes
            </h1>
            <p data-animate="heroTitle"  className={styles.heroTitle}>
              Serviços completos com foco no melhor resultado para você.
            </p>
          </div>

        <div className={styles.container__areasAtuacao}>
          
          <h2 data-animate="heroTitle"  className={styles.heroTitle}>Áreas de atuação</h2>
          <div className={styles.container__sobre}>

            <div className={styles.container__areas}>
              <DireitoCivil alt="Icone do direito civil" className={styles.icon__areas} />
              <h1>Direito Civil</h1>
              <p>Contratos, cobranças, indenizações e outras demandas patrimoniais.</p>
            </div>
            <div className={styles.container__areas}>
              <DireitoDigital alt="Icone do direito digital" className={styles.icon__areas} />
              <h1>Direito Digital e LGPD</h1>
              <p>Proteção de dados e consultoria sobre privacidade digital.</p>
            </div>
            <div className={styles.container__areas}>
              <DireitoTrabalhista alt="Icone do direito trabalhista" className={styles.icon__areas} />
              <h1>Direito Trabalhista</h1>
              <p>Ações de vínculo, verbas rescisórias, horas extras e acidentes de trabalho.</p>
            </div>
            <div className={styles.container__areas}>
              <DireitoDoConsumidor alt="Icone do direito do consumidor" className={styles.icon__areas} />
              <h1>Direito do Consumidor</h1>
              <p>Defesa em compras com defeito, cobranças indevidas e serviços mal prestados.</p>
            </div>
          </div>
          
        </div>

         <Link href="#contatoSection">
          <button className={styles.ctaButton}>
            Saiba mais
          </button>
        </Link>
      </div>

    </section>
  );
}
