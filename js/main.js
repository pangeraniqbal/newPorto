import { navigationData } from './data/navigation.js';
import { profileData } from './data/profile.js';
import { technologiesData } from './data/technologies.js';
import { journeyData } from './data/journey.js';
import { projectsData } from './data/projects.js';
import { aboutSocials, footerSocials } from './data/socials.js';
import { footerData } from './data/footer.js';

import { renderNavbar } from './components/renderNavbar.js';
import { renderHero } from './components/renderHero.js';
import { renderAbout } from './components/renderAbout.js';
import { renderTechStrip } from './components/renderTechStrip.js';
import { renderJourney } from './components/renderJourney.js';
import { renderProjects } from './components/renderProjects.js';
import { renderFooter } from './components/renderFooter.js';

import { initSmoothScroll } from './animations/smoothScroll.js';
import { initPreloader } from './animations/preloader.js';
import { initAmbientFloat } from './animations/ambientFloat.js';
import {
  initAboutReveal,
  initMobileTechReveal,
  initJourneyHeadingReveal,
  initProjectAndFooterReveals,
} from './animations/sectionReveal.js';
import { initTechScroll } from './animations/techScroll.js';
import { initJourneyAnimation } from './animations/journeyAnimation.js';
import { initProjectScroll } from './animations/projectScroll.js';
import { initNavSpy } from './animations/navSpy.js';

function renderAllSections() {
  renderNavbar(document.getElementById('navbar'), navigationData);
  renderHero(document.getElementById('home'), profileData.hero);
  renderAbout(
    document.getElementById('about'),
    profileData.about,
    aboutSocials
  );
  renderTechStrip(document.getElementById('tech'), technologiesData);
  renderJourney(document.getElementById('journey'), journeyData);
  renderProjects(document.getElementById('project'), projectsData);
  renderFooter(
    document.getElementById('contact'),
    footerData,
    footerSocials
  );
}

function initAnimations() {
  const navbarEl = document.getElementById('navbar');
  const projectEl = document.getElementById('project');

  const lenis = initSmoothScroll(navbarEl);
  initPreloader(lenis);
  initAmbientFloat();

  // Initialize ScrollTriggers strictly in top-to-bottom DOM order
  initAboutReveal();
  initTechScroll();
  initMobileTechReveal();
  initJourneyHeadingReveal();
  initJourneyAnimation();
  initProjectScroll(projectEl, projectsData);
  initProjectAndFooterReveals();
  initNavSpy(navbarEl);

  if (typeof window.ScrollTrigger !== 'undefined') {
    window.ScrollTrigger.refresh();
  }
}

function initApp() {
  if (
    typeof window.gsap !== 'undefined' &&
    typeof window.ScrollTrigger !== 'undefined'
  ) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }

  renderAllSections();
  initAnimations();
}

window.addEventListener('load', () => {
  if (typeof window.ScrollTrigger !== 'undefined') {
    window.ScrollTrigger.refresh();
  }
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
