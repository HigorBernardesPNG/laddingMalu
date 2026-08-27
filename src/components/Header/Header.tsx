import { Brand } from "@/components/Brand";
import { whatsappUrl } from "@/config/site";

import styles from "./Header.module.scss";

const navigation = [
  { href: "#inicio", label: "Início" },
  { href: "#areas-de-atuacao", label: "Atuação" },
  { href: "#sobre", label: "Sobre" },
  { href: "#contato", label: "Contato" },
];

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.content}>
        <a className={styles.brandLink} href="#inicio" aria-label="Ir para o início">
          <Brand className={styles.brand} />
        </a>

        <nav className={styles.navigation} aria-label="Navegação principal">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a
          className={styles.contactLink}
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Solicitar atendimento
        </a>

        <details className={styles.mobileMenu}>
          <summary aria-label="Abrir menu">
            <span />
            <span />
            <span />
          </summary>

          <nav aria-label="Navegação no celular">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              Solicitar atendimento
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
