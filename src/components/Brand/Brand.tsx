type BrandProps = {
  className?: string;
  inverted?: boolean;
};

import styles from "./Brand.module.scss";

export function Brand({ className = "", inverted = false }: BrandProps) {
  return (
    <div
      className={`${styles.brand} ${inverted ? styles.inverted : ""} ${className}`}
      aria-label="Maria Luiza Munhoz, advogada, OAB/SP 508.008"
    >
      <svg
        className={styles.mark}
        viewBox="0 0 72 47"
        role="img"
        aria-hidden="true"
      >
        <path d="M23.385 46.5714V0H27.6875L47.234 43.5788H47.289L66.7669 0H71.0693V46.5714H68.3476V3.25462H68.2239L48.9523 46.5714H45.5708L26.2304 3.25462H26.1067V46.5714H23.385Z" />
        <path d="M0.988403 46.5714V0H5.29085L24.8374 43.5788H24.8924L44.3702 0H48.6727V46.5714H45.951V3.25462H45.8273L26.5556 46.5714H23.1742L3.83379 3.25462H3.71008V46.5714H0.988403Z" />
      </svg>

      <span className={styles.identity}>
        <strong>Maria Luiza Munhoz</strong>
        <span>
          advogada <b>OAB/SP 508.008</b>
        </span>
      </span>
    </div>
  );
}
