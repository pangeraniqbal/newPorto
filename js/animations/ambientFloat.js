const FLOAT_PRESETS = [
  { y: -18, x: 10, rotation: 6, scale: 1.04, duration: 5.8, delay: -1.4 },
  { y: 16, x: -9, rotation: -6.5, scale: 1.03, duration: 6.4, delay: -0.6 },
  { y: -22, x: -11, rotation: 7, scale: 1.04, duration: 7.2, delay: -2.8 },
  { y: 18, x: 12, rotation: -6, scale: 1.04, duration: 6.0, delay: -1.1 },
  { y: -16, x: -10, rotation: 6.5, scale: 1.03, duration: 6.8, delay: -2.2 },
];

export function initAmbientFloat() {
  if (typeof window.gsap === 'undefined') return;

  const decorElements = document.querySelectorAll('.floating-decor');
  if (!decorElements.length) return;

  decorElements.forEach((element, index) => {
    const preset = FLOAT_PRESETS[index % FLOAT_PRESETS.length];

    window.gsap.to(element, {
      y: preset.y,
      x: preset.x,
      rotation: preset.rotation,
      scale: preset.scale,
      duration: preset.duration,
      delay: preset.delay,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  });
}
