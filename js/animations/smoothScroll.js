import {
  closeMobileMenu,
  setActiveNavItem,
} from '../components/renderNavbar.js';

function createLenisInstance() {
  if (typeof window.Lenis === 'undefined') return null;

  const lenis = new window.Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  if (typeof window.ScrollTrigger !== 'undefined') {
    lenis.on('scroll', window.ScrollTrigger.update);
  }

  if (typeof window.gsap !== 'undefined') {
    window.gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    window.gsap.ticker.lagSmoothing(0);
  }

  return lenis;
}

function scrollToAnchor(lenis, href) {
  if (href === '#home') {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    return;
  }

  const target = document.querySelector(href);
  if (!target) return;

  if (lenis) {
    lenis.scrollTo(target, { offset: 0, duration: 1.2 });
  } else {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function bindAnchorLinks(lenis, navbarContainer) {
  const anchorSelectors = [
    '[data-nav-brand]',
    '[data-nav-link]',
    '[data-mobile-nav-link]',
    '[data-smooth-scroll]',
  ].join(', ');

  document.querySelectorAll(anchorSelectors).forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;

      event.preventDefault();
      closeMobileMenu(navbarContainer);

      const sectionId = href.slice(1);
      if (sectionId) {
        setActiveNavItem(navbarContainer, sectionId);
      }

      scrollToAnchor(lenis, href);
    });
  });
}

export function initSmoothScroll(navbarContainer) {
  const lenis = createLenisInstance();
  bindAnchorLinks(lenis, navbarContainer);
  return lenis;
}
