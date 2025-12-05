'use client';
import styles from './Header.module.scss';
import LogoHero from "../../../public/images/logoComEscritaFooter.svg";
// import Image from 'next/image';  

const Header = () => {
  return (
    
    <section className={styles.headerInner}>

        <a href="#" className={styles.logo}>
        <LogoHero alt="Logo da advogada Maria Luiza Munhoz" className={styles.logoHero}/>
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
