const JOURNEY_CURVE_PATH_D =
  'M81.067 14.7083C81.067 14.7083 -79.5074 261.254 81.067 642.531C241.641 1023.81 81.0669 1270.35 81.0669 1270.35C81.0669 1270.35 -92.3326 1520.17 81.0648 1898.18C254.462 2276.19 81.067 2526 81.067 2526';

const JOURNEY_NODE_POINTS = [
  { cx: 81.07, cy: 14.71 },
  { cx: 81.07, cy: 642.53 },
  { cx: 81.07, cy: 1270.35 },
  { cx: 81.06, cy: 1898.18 },
];

function createDesktopCurveSvgMarkup() {
  const nodesMarkup = JOURNEY_NODE_POINTS.map(
    (point, index) => `
      <circle
        class="journey-node"
        data-journey-node="${index}"
        cx="${point.cx}"
        cy="${point.cy}"
        r="14"
        fill="#232323"
      />
    `
  ).join('');

  return `
    <svg
      viewBox="0 0 164 2540"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      class="h-full w-auto max-w-none overflow-visible"
      aria-hidden="true"
    >
      <path
        id="journey-svg-path"
        d="${JOURNEY_CURVE_PATH_D}"
        stroke="#232323"
        stroke-width="8"
        stroke-linecap="round"
      />
      ${nodesMarkup}
    </svg>
  `;
}

function createJourneyItemMarkup(item, pushpinImage) {
  const isPhotoRight = item.photoSide === 'right';
  const photoOrderClass = isPhotoRight
    ? 'lg:order-2 lg:justify-self-start lg:ml-8 xl:ml-12 2xl:ml-14'
    : 'lg:order-1 lg:justify-self-end lg:mr-8 xl:mr-12 2xl:mr-14';
  const textOrderClass = isPhotoRight
    ? 'lg:order-1 lg:justify-self-end'
    : 'lg:order-2 lg:justify-self-start';
  const photoTiltClass = isPhotoRight
    ? 'lg:rotate-3 lg:hover:rotate-0'
    : 'lg:-rotate-3 lg:hover:rotate-0';
  const pushpinPosClass = isPhotoRight ? 'left-4 -scale-x-100' : 'right-4';

  const subtitleMarkup = item.subtitle
    ? `<p class="mt-0.5 font-bold text-ink/50 leading-[1.18] text-[clamp(1.05rem,1.8vw,2.3rem)]">${item.subtitle}</p>`
    : '';

  return `
    <article
      data-journey-item="${item.id}"
      class="relative pl-9 sm:pl-12 lg:pl-0 grid grid-cols-1 lg:grid-cols-2 items-center gap-5 md:gap-8 lg:gap-x-28 xl:gap-x-36 2xl:gap-x-44"
    >
      <span
        class="journey-mobile-node lg:hidden absolute left-[2px] top-3 w-[16px] h-[16px] rounded-full bg-ink"
        aria-hidden="true"
      ></span>

      <!-- Outer wrapper reserved for GSAP scroll animation -->
      <div class="journey-photo-wrapper order-1 ${photoOrderClass} w-full max-w-[320px] sm:max-w-[360px] lg:max-w-[345px] xl:max-w-[395px] 2xl:max-w-[460px]">
        <!-- Inner card handles static subtle tilt & smooth straighten on hover -->
        <div class="relative rotate-0 ${photoTiltClass} transition-transform duration-500 ease-out">
          <img
            src="${item.image}"
            alt="${item.imageAlt}"
            loading="lazy"
            class="block w-full aspect-[544/326] object-cover rounded-[14px] xl:rounded-[16px]"
          />

          <img
            src="${pushpinImage}"
            alt=""
            loading="lazy"
            class="hidden lg:block absolute -top-3 ${pushpinPosClass} w-[32px] xl:w-[38px] 2xl:w-[44px] h-auto pointer-events-none select-none mix-blend-multiply"
            aria-hidden="true"
          />
        </div>
      </div>

      <!-- Outer text wrapper reserved for GSAP scroll animation -->
      <div class="journey-text-wrapper order-2 ${textOrderClass} text-left w-full max-w-[470px] xl:max-w-[530px] 2xl:max-w-[610px]">
        <h3 class="font-bold text-ink leading-[1.12] text-[clamp(1.35rem,2.4vw,3.05rem)]">
          ${item.title}
        </h3>
        ${subtitleMarkup}
        <p class="mt-3 sm:mt-3.5 text-ink/60 font-normal leading-[1.55] text-[clamp(0.84rem,0.94vw,1.12rem)]">
          ${item.description}
        </p>
      </div>
    </article>
  `;
}

export function renderJourney(container, data) {
  if (!container || !data) return;

  const itemsMarkup = data.items
    .map((item) => createJourneyItemMarkup(item, data.pushpinImage))
    .join('');

  container.innerHTML = `
    <div class="w-full max-w-[1840px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-[7.5%] pt-16 sm:pt-20 lg:pt-24 pb-20 sm:pb-28 lg:pb-32 relative">
      <div class="relative">
        <div
          class="floating-decor hidden lg:block absolute left-8 xl:left-16 2xl:left-24 top-14 pointer-events-none select-none"
          aria-hidden="true"
        >
          <img
            src="${data.decorIcons.map}"
            alt=""
            loading="lazy"
            class="w-[86px] xl:w-[106px] 2xl:w-[128px] h-auto rotate-[15deg]"
          />
        </div>

        <div
          class="floating-decor hidden lg:block absolute right-8 xl:right-16 2xl:right-24 -top-4 pointer-events-none select-none"
          aria-hidden="true"
        >
          <img
            src="${data.decorIcons.location}"
            alt=""
            loading="lazy"
            class="w-[92px] xl:w-[114px] 2xl:w-[136px] h-auto rotate-[22deg]"
          />
        </div>

        <h2 class="text-center font-semibold text-ink leading-[1.1] text-[clamp(2.05rem,3.8vw,4.5rem)]">
          ${data.heading}
        </h2>
      </div>

      <div
        id="journey-timeline"
        class="relative mt-12 sm:mt-16 lg:mt-20 lg:pt-8 lg:pb-16"
      >
        <!-- Desktop Center Curved SVG Timeline -->
        <div
          class="hidden lg:flex justify-center pointer-events-none select-none absolute left-1/2 -translate-x-1/2 top-0 bottom-0"
          aria-hidden="true"
        >
          ${createDesktopCurveSvgMarkup()}
        </div>

        <!-- Mobile Left Straight Vertical Line -->
        <div
          id="journey-mobile-line"
          class="lg:hidden pointer-events-none absolute left-[9px] top-2 bottom-2 w-[2.5px] bg-ink rounded-full"
          aria-hidden="true"
        ></div>

        <!-- 4 Uniform-Row Milestones -->
        <div class="relative z-10 flex flex-col gap-12 sm:gap-16 lg:grid lg:grid-rows-4 lg:gap-y-24 xl:gap-y-28">
          ${itemsMarkup}
        </div>
      </div>
    </div>
  `;
}
