function waitForFontsReady(timeoutMs = 1500) {
  if (!document.fonts || !document.fonts.ready) {
    return Promise.resolve();
  }

  return Promise.race([
    document.fonts.ready,
    new Promise((resolve) => window.setTimeout(resolve, timeoutMs)),
  ]);
}

export function initPreloader(lenis) {
  const preloader = document.getElementById('preloader');
  const progressBar = document.getElementById('preloader-bar');
  const percentText = document.getElementById('preloader-percent');
  const heroItems = document.querySelectorAll('.hero-reveal');

  if (!preloader) return;

  lenis?.stop();

  if (typeof window.gsap === 'undefined') {
    preloader.style.display = 'none';
    lenis?.start();
    return;
  }

  if (heroItems.length) {
    window.gsap.set(heroItems, { opacity: 0, y: 22 });
  }

  const counter = { value: 0 };
  const progressPromise = new Promise((resolve) => {
    window.gsap.to(counter, {
      value: 100,
      duration: 2.8,
      ease: 'power2.inOut',
      onUpdate: () => {
        const rounded = Math.round(counter.value);
        if (progressBar) progressBar.style.width = `${rounded}%`;
        if (percentText) percentText.textContent = `${rounded}%`;
      },
      onComplete: resolve,
    });
  });

  Promise.all([progressPromise, waitForFontsReady()]).then(() => {
    const exitTimeline = window.gsap.timeline({ delay: 0.35 });

    exitTimeline.to(preloader, {
      yPercent: -100,
      duration: 1.0,
      ease: 'power4.inOut',
      onComplete: () => {
        preloader.style.display = 'none';
        lenis?.start();
        if (typeof window.ScrollTrigger !== 'undefined') {
          window.ScrollTrigger.refresh();
        }
      },
    });

    if (heroItems.length) {
      exitTimeline.to(
        heroItems,
        {
          opacity: 1,
          y: 0,
          duration: 0.52,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        '-=0.35'
      );
    }
  });
}
