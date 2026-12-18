function setupDesktopJourney(timeline) {
  const path = document.getElementById('journey-svg-path');
  const nodes = timeline.querySelectorAll('.journey-node');

  if (path) {
    const pathLength = path.getTotalLength();

    window.gsap.set(path, {
      strokeDasharray: pathLength,
      strokeDashoffset: pathLength,
    });

    window.gsap.to(path, {
      strokeDashoffset: 0,
      duration: 2.4,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: timeline,
        start: 'top 72%',
        once: true,
      },
    });
  }

  if (nodes.length) {
    window.gsap.from(nodes, {
      scale: 0,
      opacity: 0,
      transformOrigin: 'center center',
      duration: 0.45,
      stagger: 0.48,
      ease: 'back.out(1.7)',
      scrollTrigger: {
        trigger: timeline,
        start: 'top 72%',
        once: true,
      },
    });
  }

  const items = timeline.querySelectorAll('[data-journey-item]');
  items.forEach((item) => {
    const photoWrapper = item.querySelector('.journey-photo-wrapper');
    const textWrapper = item.querySelector('.journey-text-wrapper');
    const targets = [photoWrapper, textWrapper].filter(Boolean);

    if (!targets.length) return;

    window.gsap.from(targets, {
      opacity: 0,
      y: 34,
      duration: 0.8,
      stagger: 0.14,
      ease: 'power2.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: item,
        start: 'top 82%',
        once: true,
      },
    });
  });
}

function setupMobileJourney(timeline) {
  const mobileLine = document.getElementById('journey-mobile-line');
  const mobileNodes = timeline.querySelectorAll('.journey-mobile-node');

  if (mobileLine) {
    window.gsap.fromTo(
      mobileLine,
      { scaleY: 0 },
      {
        scaleY: 1,
        transformOrigin: 'top center',
        duration: 2.0,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: timeline,
          start: 'top 78%',
          once: true,
        },
      }
    );
  }

  if (mobileNodes.length) {
    window.gsap.from(mobileNodes, {
      scale: 0,
      opacity: 0,
      duration: 0.4,
      stagger: 0.35,
      ease: 'back.out(1.7)',
      scrollTrigger: {
        trigger: timeline,
        start: 'top 78%',
        once: true,
      },
    });
  }

  const items = timeline.querySelectorAll('[data-journey-item]');
  items.forEach((item) => {
    window.gsap.from(item, {
      opacity: 0,
      y: 26,
      duration: 0.7,
      ease: 'power2.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: item,
        start: 'top 85%',
        once: true,
      },
    });
  });
}

export function initJourneyAnimation() {
  if (
    typeof window.gsap === 'undefined' ||
    typeof window.ScrollTrigger === 'undefined'
  ) {
    return;
  }

  const timeline = document.getElementById('journey-timeline');
  if (!timeline) return;

  const mm = window.gsap.matchMedia();

  mm.add('(min-width: 1024px)', () => {
    setupDesktopJourney(timeline);
  });

  mm.add('(max-width: 1023px)', () => {
    setupMobileJourney(timeline);
  });
}
