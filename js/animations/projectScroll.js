import { updateActiveProjectPanel } from '../components/renderProjects.js';

export function initProjectScroll(projectSection, projects) {
  if (
    !projectSection ||
    !Array.isArray(projects) ||
    projects.length === 0 ||
    typeof window.gsap === 'undefined' ||
    typeof window.ScrollTrigger === 'undefined'
  ) {
    return;
  }

  const mm = window.gsap.matchMedia();

  mm.add('(min-width: 1024px)', () => {
    const panel = projectSection.querySelector('#project-active-panel');
    const triggers = projectSection.querySelectorAll('[data-project-trigger]');

    if (!panel || !triggers.length) return;

    let activeIndex = 0;

    const swapProjectContent = (nextIndex) => {
      if (nextIndex === activeIndex || !projects[nextIndex]) return;
      activeIndex = nextIndex;

      window.gsap.killTweensOf(panel);
      window.gsap.to(panel, {
        opacity: 0,
        y: -14,
        duration: 0.2,
        ease: 'power2.in',
        overwrite: 'auto',
        onComplete: () => {
          updateActiveProjectPanel(projectSection, projects[activeIndex]);
          window.gsap.fromTo(
            panel,
            { opacity: 0, y: 16 },
            {
              opacity: 1,
              y: 0,
              duration: 0.35,
              ease: 'power2.out',
              overwrite: 'auto',
            }
          );
        },
      });
    };

    triggers.forEach((triggerEl, index) => {
      const imageFigure = triggerEl.querySelector('figure') || triggerEl;

      window.ScrollTrigger.create({
        trigger: imageFigure,
        start: 'center 62%',
        end: 'center 38%',
        onEnter: () => swapProjectContent(index),
        onEnterBack: () => swapProjectContent(index),
      });
    });
  });
}
