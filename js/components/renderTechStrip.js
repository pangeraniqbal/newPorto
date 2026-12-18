function createDesktopTechLogoMarkup(item) {
  return `
    <li class="w-16 h-16 lg:w-20 lg:h-20 flex items-center justify-center shrink-0">
      <img
        src="${item.icon}"
        alt="${item.label}"
        title="${item.name}"
        loading="lazy"
        class="max-w-full max-h-full w-auto h-auto"
      />
    </li>
  `;
}

function createMobileTechLogoMarkup(item) {
  return `
    <li class="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center">
      <img
        src="${item.icon}"
        alt="${item.label}"
        title="${item.name}"
        loading="lazy"
        class="max-w-full max-h-full w-auto h-auto"
      />
    </li>
  `;
}

export function renderTechStrip(container, data) {
  if (!container || !data) return;

  const desktopLogosMarkup = data.items
    .map(createDesktopTechLogoMarkup)
    .join('');
  const mobileLogosMarkup = data.items
    .map(createMobileTechLogoMarkup)
    .join('');

  container.innerHTML = `
    <!-- Desktop & Tablet (>= 768px): Full-Screen Pinned Horizontal Scroll Stage -->
    <div
      id="tech-stage"
      class="hidden md:flex items-center w-full h-screen min-h-screen overflow-x-clip"
    >
      <div
        id="tech-track"
        class="relative flex items-center flex-nowrap shrink-0 will-change-transform"
      >
        <h2
          id="tech-title"
          class="shrink-0 whitespace-nowrap text-ink font-bold uppercase tracking-[0.03em] text-6xl lg:text-7xl xl:text-8xl leading-none select-none"
        >
          ${data.heading}
        </h2>

        <div class="w-[55vw] shrink-0" aria-hidden="true"></div>

        <ul
          id="tech-logos"
          class="flex items-center flex-nowrap shrink-0 gap-12 lg:gap-16 xl:gap-20"
          aria-label="Daftar teknologi"
        >
          ${desktopLogosMarkup}
        </ul>
      </div>
    </div>

    <!-- Mobile (< 768px): Static Vertical Stack with Symmetrical 3x2 Grid -->
    <div
      id="tech-mobile"
      class="md:hidden min-h-fit w-full max-w-[1840px] mx-auto px-6 py-20 flex flex-col items-center justify-center"
    >
      <h2 class="text-ink font-bold uppercase tracking-[0.02em] text-2xl sm:text-3xl text-center">
        ${data.heading}
      </h2>

      <ul
        class="mt-10 grid grid-cols-3 items-center justify-items-center gap-x-9 gap-y-8"
        aria-label="Daftar teknologi"
      >
        ${mobileLogosMarkup}
      </ul>
    </div>
  `;
}
