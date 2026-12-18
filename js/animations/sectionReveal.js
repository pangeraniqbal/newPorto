export function initAboutReveal() {
  if (
    typeof window.gsap === 'undefined' ||
    typeof window.ScrollTrigger === 'undefined'
  ) {
    return;
  }

  const aboutSection = document.getElementById('about');
  if (!aboutSection) return;

  const textItems = aboutSection.querySelectorAll('.about-reveal');
  const portraitWrapper = aboutSection.querySelector('.about-portrait-reveal');

  if (textItems.length) {
    window.gsap.from(textItems, {
      opacity: 0,
      y: 30,
      duration: 1.0,
      stagger: 0.14,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: aboutSection,
        start: 'top 76%',
        once: true,
      },
    });
  }

  if (portraitWrapper) {
    window.gsap.from(portraitWrapper, {
      opacity: 0,
      y: 40,
      duration: 1.1,
      delay: 0.18,
      ease: 'power2.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: aboutSection,
        start: 'top 76%',
        once: true,
      },
    });
  }
}

export function initMobileTechReveal() {
  if (
    typeof window.gsap === 'undefined' ||
    typeof window.ScrollTrigger === 'undefined'
  ) {
    return;
  }

  const mobileTech = document.getElementById('tech-mobile');
  if (!mobileTech) return;

  const mm = window.gsap.matchMedia();

  mm.add('(max-width: 767px)', () => {
    const heading = mobileTech.querySelector('h2');
    const icons = mobileTech.querySelectorAll('li');

    if (heading) {
      window.gsap.from(heading, {
        opacity: 0,
        y: 22,
        duration: 0.75,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: mobileTech,
          start: 'top 84%',
          once: true,
        },
      });
    }

    if (icons.length) {
      window.gsap.from(icons, {
        opacity: 0,
        y: 24,
        scale: 0.92,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: mobileTech,
          start: 'top 80%',
          once: true,
        },
      });
    }
  });
}

export function initJourneyHeadingReveal() {
  if (
    typeof window.gsap === 'undefined' ||
    typeof window.ScrollTrigger === 'undefined'
  ) {
    return;
  }

  const journeyHeading = document.querySelector('#journey > div > div > h2');
  if (!journeyHeading) return;

  window.gsap.from(journeyHeading, {
    opacity: 0,
    y: 24,
    duration: 0.75,
    ease: 'power2.out',
    clearProps: 'transform',
    scrollTrigger: {
      trigger: journeyHeading,
      start: 'top 86%',
      once: true,
    },
  });
}

export function initProjectAndFooterReveals() {
  if (
    typeof window.gsap === 'undefined' ||
    typeof window.ScrollTrigger === 'undefined'
  ) {
    return;
  }

  const projectSection = document.getElementById('project');
  const footer = document.getElementById('contact');
  const mainEl = document.querySelector('main');
  const mm = window.gsap.matchMedia();

  mm.add('(min-width: 1024px)', () => {
    if (projectSection) {
      const activePanel = projectSection.querySelector('#project-active-panel');
      const figures = projectSection.querySelectorAll(
        '[data-project-trigger] figure'
      );

      if (activePanel) {
        window.gsap.from(activePanel, {
          opacity: 0,
          y: 28,
          duration: 0.8,
          ease: 'power2.out',
          overwrite: 'auto',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: projectSection,
            start: 'top 78%',
            once: true,
          },
        });
      }

      figures.forEach((figure) => {
        window.gsap.from(figure, {
          opacity: 0,
          y: 34,
          scale: 0.97,
          duration: 0.8,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: figure,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }

    if (footer && mainEl) {
      const targets = footer.querySelectorAll('div > div > div > div, p, ul li');
      if (targets.length) {
        window.gsap.from(targets, {
          opacity: 0,
          y: 22,
          duration: 0.7,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: mainEl,
            start: 'bottom 95%',
            once: true,
          },
        });
      }
    }
  });

  mm.add('(max-width: 1023px)', () => {
    if (projectSection) {
      const cards = projectSection.querySelectorAll('[data-project-card]');
      cards.forEach((card) => {
        window.gsap.from(card, {
          opacity: 0,
          y: 28,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }

    if (footer) {
      const targets = footer.querySelectorAll('div > div > div > div, p, ul li');
      if (targets.length) {
        window.gsap.from(targets, {
          opacity: 0,
          y: 22,
          duration: 0.7,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: footer,
            start: 'top 88%',
            once: true,
          },
        });
      }
    }
  });
}
