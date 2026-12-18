export function renderHero(container, hero) {
  if (!container || !hero) return;

  container.innerHTML = `
    <div
      class="hero-radial-vignette absolute inset-0 pointer-events-none"
      aria-hidden="true"
    ></div>

    <div class="relative z-10 w-full max-w-[1840px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-[7.5%] pt-24 pb-16 lg:pt-28 lg:pb-20">
      <div class="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
        <div class="lg:col-span-6 relative z-10">
          <h1 class="hero-reveal font-bold leading-[1.06] tracking-[-0.015em] text-[clamp(2.1rem,3.95vw,4.65rem)]">
            <span class="block text-ink">${hero.titlePrimary}</span>
            <span class="block text-muted">${hero.titleSecondary}</span>
          </h1>

          <p class="hero-reveal mt-2 sm:mt-3 text-[clamp(0.85rem,1.02vw,1.2rem)] font-normal text-ink/60">
            ${hero.subtitle}
          </p>

          <a
            href="${hero.ctaHref}"
            data-smooth-scroll
            class="hero-reveal mt-7 sm:mt-9 inline-flex items-center justify-center gap-4 sm:gap-5 w-[168px] sm:w-[186px] xl:w-[212px] h-[46px] sm:h-[50px] xl:h-[56px] rounded-[12px] xl:rounded-[14px] bg-ink text-surface text-[15px] sm:text-[16px] xl:text-[19px] font-bold transition-transform duration-200 hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink group"
          >
            <span>${hero.ctaLabel}</span>
            <img
              src="${hero.ctaIcon}"
              alt=""
              class="w-[18px] sm:w-[20px] xl:w-[23px] h-auto shrink-0 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </div>

        <div
          class="hidden md:block lg:col-span-6 relative h-[340px] lg:h-[420px] xl:h-[490px] pointer-events-none select-none"
          aria-hidden="true"
        >
          <div
            class="floating-decor absolute top-[10%] left-[4%]"
            aria-hidden="true"
          >
            <img
              src="${hero.decorIcons.monitor}"
              alt=""
              class="w-[98px] lg:w-[120px] xl:w-[140px] 2xl:w-[158px] h-auto -rotate-[30deg]"
            />
          </div>

          <div
            class="floating-decor absolute top-[2%] right-[6%]"
            aria-hidden="true"
          >
            <img
              src="${hero.decorIcons.user}"
              alt=""
              class="w-[82px] lg:w-[100px] xl:w-[118px] 2xl:w-[134px] h-auto -rotate-[12deg]"
            />
          </div>

          <div
            class="floating-decor absolute bottom-[4%] left-[34%]"
            aria-hidden="true"
          >
            <img
              src="${hero.decorIcons.code}"
              alt=""
              class="w-[128px] lg:w-[158px] xl:w-[186px] 2xl:w-[212px] h-auto rotate-[20deg]"
            />
          </div>
        </div>
      </div>
    </div>
  `;
}
