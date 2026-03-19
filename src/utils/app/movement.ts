export default function smoothScrollToElement(
  duration: number,
  elementHeight: number
) {
  const start = window.scrollY;
  const end = elementHeight;

  const startTime = performance.now();

  const scroll = (currentTime: number) => {
    const progress = Math.min(1, (currentTime - startTime) / duration);
    const easeInOutQuad = (t: number) =>
      t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

    window.scrollTo(0, start + (end - start) * easeInOutQuad(progress));

    if (progress < 1) {
      requestAnimationFrame(scroll);
    }
  };

  requestAnimationFrame(scroll);
}
