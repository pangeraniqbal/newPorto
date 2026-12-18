function createAboutSocialMarkup(item) {
  const externalAttrs = item.external
    ? 'target="_blank" rel="noopener noreferrer"'
    : '';

  return `
    <li>
      <a
        href="${item.href}"
        ${externalAttrs}
        aria-label="${item.label}"
        class="w-[46px] h-[46px] sm:w-[50px] sm:h-[50px] xl:w-[56px] xl:h-[56px] rounded-full border border-ink/70 flex items-center justify-center transition-colors duration-200 hover:bg-muted/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        <img
          src="${item.icon}"
          alt=""
          class="max-w-[20px] max-h-[20px] sm:max-w-[22px] sm:max-h-[22px] xl:max-w-[26px] xl:max-h-[26px] w-auto h-auto"
          aria-hidden="true"
        />
      </a>
    </li>
  `;
}

export function renderAbout(container, about, socials) {
  if (!container || !about) return;

  const socialsMarkup = (socials ?? []).map(createAboutSocialMarkup).join('');

  container.innerHTML = `
    <div class="relative w-full border-b border-ink/[0.06]">
      <div class="w-full max-w-[1840px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-[7.5%] pt-24">
        <div class="grid grid-cols-1 lg:grid-cols-12 items-end gap-8 lg:gap-8 lg:min-h-[min(86vh,840px)]">
          <div class="lg:col-span-6 pb-2 lg:pb-20 lg:self-center">
            <p class="about-reveal font-bold leading-[1.12] text-ink/50 text-[clamp(1.45rem,2.55vw,3.15rem)]">
              ${about.greeting}
            </p>

            <h2 class="about-reveal mt-1 font-bold leading-[1.06] tracking-[-0.015em] text-ink text-[clamp(2.1rem,3.85vw,4.55rem)]">
              ${about.name}
            </h2>

            <p class="about-reveal mt-4 sm:mt-5 max-w-[500px] xl:max-w-[560px] 2xl:max-w-[620px] text-[clamp(0.85rem,0.96vw,1.15rem)] leading-[1.55] font-normal text-ink/60">
              ${about.bio}
            </p>

            <div class="about-reveal mt-7 sm:mt-9 flex flex-wrap items-center gap-4 sm:gap-7">
              <a
                href="${about.cvUrl}"
                download="${about.cvFilename}"
                class="inline-flex items-center justify-center w-[168px] sm:w-[186px] xl:w-[212px] h-[46px] sm:h-[50px] xl:h-[56px] rounded-[12px] xl:rounded-[14px] bg-ink text-white border border-white text-[15px] sm:text-[16px] xl:text-[19px] font-bold transition-transform duration-200 hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                ${about.cvLabel}
              </a>

              <ul
                class="flex items-center gap-3.5 sm:gap-4"
                aria-label="Tautan media sosial utama"
              >
                ${socialsMarkup}
              </ul>
            </div>
          </div>

          <div class="lg:col-span-6 relative flex justify-center lg:justify-end self-end">
            <!-- Layer 1: Outer wrapper exclusively for GSAP entrance animation -->
            <div class="about-portrait-reveal w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[445px] xl:max-w-[520px] 2xl:max-w-[590px]">
              <!-- Layer 2: Static mask & hover trigger container (overflow-hidden scoped strictly to photo box) -->
              <div class="relative overflow-hidden group cursor-pointer">
                <!-- Layer 3: Full-torso portrait image rising smoothly on desktop hover -->
                <img
                  src="${about.portraitImage}"
                  alt="${about.portraitAlt}"
                  class="block w-full h-auto object-contain object-bottom select-none translate-y-0 md:translate-y-[28%] md:group-hover:translate-y-0 transition-transform duration-500 ease-out will-change-transform"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        class="about-photo-accent absolute z-10 bottom-0 right-0 w-full lg:w-[56%] h-10 sm:h-12 lg:h-14 pointer-events-none"
        aria-hidden="true"
      ></div>
    </div>
  `;
}
