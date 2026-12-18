import { setActiveNavItem } from '../components/renderNavbar.js';

const TRACKED_SECTIONS = ['about', 'tech', 'journey', 'project'];

export function initNavSpy(navbarContainer) {
  if (
    !navbarContainer ||
    typeof window.ScrollTrigger === 'undefined'
  ) {
    return;
  }

  TRACKED_SECTIONS.forEach((sectionId) => {
    const sectionEl = document.getElementById(sectionId);
    if (!sectionEl) return;

    window.ScrollTrigger.create({
      trigger: sectionEl,
      start: 'top 45%',
      end: 'bottom 45%',
      onEnter: () => setActiveNavItem(navbarContainer, sectionId),
      onEnterBack: () => setActiveNavItem(navbarContainer, sectionId),
      onLeaveBack:
        sectionId === 'about'
          ? () => setActiveNavItem(navbarContainer, 'home')
          : undefined,
    });
  });
}
