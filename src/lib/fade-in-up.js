export function animateOnView({
  selector,
  animationClass = "animationViewer",
  threshold = 0.2,
  rootMargin = "0px",
  once = true,
}) {
  if (typeof window === "undefined") return () => {};

  const elements = document.querySelectorAll(selector);
  if (!elements.length) return () => {};

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add(animationClass));
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const el = entry.target;

        if (entry.isIntersecting) {
          el.classList.add(animationClass);

          if (once) observer.unobserve(el); // não anima de novo
        } else {
          if (!once) el.classList.remove(animationClass); // replay opcional
        }
      });
    },
    { threshold, rootMargin }
  );

  elements.forEach((el) => observer.observe(el));

  return () => observer.disconnect();
}
