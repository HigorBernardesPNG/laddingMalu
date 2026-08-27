"use client";

import Image from "next/image";
import type { CSSProperties, TouchEvent } from "react";
import { useRef, useState } from "react";

import { practiceAreas } from "@/content/landing-page";

import styles from "./AreasSection.module.scss";

const SWIPE_INTENT_THRESHOLD = 10;
const SWIPE_CHANGE_THRESHOLD = 40;

type TouchOrigin = {
  x: number;
  y: number;
};

type CarouselStyle = CSSProperties & {
  "--active-index": number;
};

export function AreasSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchOrigin = useRef<TouchOrigin | null>(null);
  const horizontalDelta = useRef(0);
  const isHorizontalSwipe = useRef(false);

  const showPreviousArea = () => {
    setActiveIndex(
      (currentIndex) =>
        (currentIndex - 1 + practiceAreas.length) % practiceAreas.length,
    );
  };

  const showNextArea = () => {
    setActiveIndex(
      (currentIndex) => (currentIndex + 1) % practiceAreas.length,
    );
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    touchOrigin.current = { x: touch.clientX, y: touch.clientY };
    horizontalDelta.current = 0;
    isHorizontalSwipe.current = false;
  };

  const handleTouchMove = (event: TouchEvent<HTMLDivElement>) => {
    if (!touchOrigin.current) return;

    const touch = event.touches[0];
    const deltaX = touch.clientX - touchOrigin.current.x;
    const deltaY = touch.clientY - touchOrigin.current.y;

    if (
      !isHorizontalSwipe.current &&
      Math.abs(deltaX) > SWIPE_INTENT_THRESHOLD &&
      Math.abs(deltaX) > Math.abs(deltaY)
    ) {
      isHorizontalSwipe.current = true;
    }

    if (isHorizontalSwipe.current) {
      event.preventDefault();
      horizontalDelta.current = deltaX;
    }
  };

  const handleTouchEnd = () => {
    if (horizontalDelta.current <= -SWIPE_CHANGE_THRESHOLD) {
      showNextArea();
    } else if (horizontalDelta.current >= SWIPE_CHANGE_THRESHOLD) {
      showPreviousArea();
    }

    touchOrigin.current = null;
    horizontalDelta.current = 0;
    isHorizontalSwipe.current = false;
  };

  const carouselStyle: CarouselStyle = { "--active-index": activeIndex };

  return (
    <section id="areas-de-atuacao" className={styles.section}>
      <div className={styles.content}>
        <h2 className={styles.title}>Áreas de atuação</h2>

        <div className={styles.carouselShell}>
          <button
            className={`${styles.navigationButton} ${styles.previousButton}`}
            type="button"
            onClick={showPreviousArea}
            aria-label="Exibir área anterior"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15.5 4.5 8 12l7.5 7.5" />
            </svg>
          </button>

          <div
            className={styles.carouselViewport}
            role="region"
            aria-label="Áreas de atuação"
            aria-roledescription="carrossel no celular"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div className={styles.areasGrid} style={carouselStyle}>
              {practiceAreas.map((area) => (
                <article
                  key={area.title}
                  className={styles.areaCard}
                >
                  <span className={styles.iconFrame}>
                    <Image
                      src={area.image.src}
                      alt=""
                      width={64}
                      height={64}
                    />
                  </span>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </article>
              ))}
            </div>
          </div>

          <button
            className={`${styles.navigationButton} ${styles.nextButton}`}
            type="button"
            onClick={showNextArea}
            aria-label="Exibir próxima área"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m8.5 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>

        <div className={styles.carouselStatus}>
          <p aria-live="polite">
            {activeIndex + 1} de {practiceAreas.length}
            <span className="srOnly">: {practiceAreas[activeIndex].title}</span>
          </p>

          <div className={styles.pagination} aria-label="Selecionar área">
            {practiceAreas.map((area, index) => (
              <button
                key={area.title}
                type="button"
                className={index === activeIndex ? styles.activeDot : ""}
                onClick={() => setActiveIndex(index)}
                aria-label={`Exibir ${area.title}`}
                aria-current={index === activeIndex ? "true" : undefined}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
