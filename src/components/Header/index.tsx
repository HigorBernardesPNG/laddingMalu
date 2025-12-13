'use client';
import styles from './Header.module.scss';
import Image from 'next/image';  

const Header = () => {
  return (
    
    <section className={styles.headerInner}>

        <a href="#">
          <Image
            src="/images/logoComEscritaFooter.svg"
            alt="Logo da advogada Maria Luiza Munhoz"
            width={429}
            height={201}
            className={styles.logoHero}
            priority
          />
        </a>

        <nav className={styles.nav}>
        <a href="#inicio">Início</a>
        <a href="#sobre">Sobre</a>
        <a href="#atuacoes">Atuações</a>
        <a href="#contato">Contato</a>
        </nav>  

        <button className={styles.menuToggle} aria-label="Abrir menu">
        <span></span>
        <span></span>
        <span></span>
        </button>
    </section>
      
  );
};

export default Header;
