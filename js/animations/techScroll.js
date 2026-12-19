export function initTechScroll() {
  if (
    typeof window.gsap === 'undefined' ||
    typeof window.ScrollTrigger === 'undefined'
  ) {
    return;
  }

  const techSection = document.getElementById('tech');
  const stage = document.getElementById('tech-stage');
  const track = document.getElementById('tech-track');
  const titleEl = document.getElementById('tech-title');
  const logosEl = document.getElementById('tech-logos');

  if (!techSection || !stage || !track || !titleEl || !logosEl) return;

  const mm = window.gsap.matchMedia();

  mm.add('(min-width: 768px)', () => {
    const getStartX = () =>
      stage.clientWidth / 2 - (titleEl.offsetLeft + titleEl.offsetWidth / 2);

    const getEndX = () =>
      stage.clientWidth / 2 - (logosEl.offsetLeft + logosEl.offsetWidth / 2);

    const timeline = window.gsap.timeline({
      scrollTrigger: {
        trigger: techSection,
        start: 'top top',
        end: '+=1500',
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    timeline.fromTo(
      track,
      { x: getStartX },
      {
        x: getEndX,
        duration: 0.85,
        ease: 'none',
      }
    );

    timeline.to({}, { duration: 0.15 });
  });
}
