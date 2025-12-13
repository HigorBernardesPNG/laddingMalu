export function animateOnView({
  selector,
  animationClass = "animationViewer",
  threshold = 0.2,
  rootMargin = "0px",
}) {
  // Next/SSR safe
  if (typeof window === "undefined") return () => {};

  // fallback simples
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(selector).forEach((el) => el.classList.add(animationClass));
    return () => {};
  }

  const elements = document.querySelectorAll(selector);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const el = entry.target;

        if (entry.isIntersecting) {
          el.classList.add(animationClass);
        } else {
          // remove pra animar de novo quando entrar
          el.classList.remove(animationClass);
        }
      });
    },
    { threshold, rootMargin }
  );

  elements.forEach((el) => observer.observe(el));

  // cleanup
  return () => observer.disconnect();
}
