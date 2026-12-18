function createFooterSocialMarkup(item) {
  const externalAttrs = item.external
    ? 'target="_blank" rel="noopener noreferrer"'
    : '';

  return `
    <li>
      <a
        href="${item.href}"
        ${externalAttrs}
        aria-label="${item.label}"
        class="w-full h-[44px] sm:h-[48px] xl:h-[52px] rounded-[12px] xl:rounded-[14px] bg-muted/25 hover:bg-muted/45 flex items-center justify-center transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        <img
          src="${item.icon}"
          alt=""
          class="max-w-[20px] max-h-[20px] sm:max-w-[23px] sm:max-h-[23px] xl:max-w-[26px] xl:max-h-[26px] w-auto h-auto"
          aria-hidden="true"
        />
      </a>
    </li>
  `;
}

export function renderFooter(container, footer, socials) {
  if (!container || !footer) return;

  const socialsMarkup = (socials ?? []).map(createFooterSocialMarkup).join('');

  container.innerHTML = `
    <div class="w-full max-w-[1840px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-[7.5%] pt-14 sm:pt-16 lg:pt-20 pb-12 sm:pb-14 lg:pb-16">
      <div class="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-10">
        <div class="lg:col-span-6">
          <div class="flex items-center gap-4">
            <img
              src="${footer.brandLogo}"
              alt=""
              class="w-[54px] sm:w-[66px] lg:w-[74px] xl:w-[86px] 2xl:w-[100px] h-auto shrink-0"
              aria-hidden="true"
            />
            <span class="font-bold text-ink leading-none tracking-[0.01em] text-[clamp(1.4rem,2.15vw,2.6rem)]">
              ${footer.brandName}
            </span>
          </div>

          <p class="mt-5 sm:mt-7 max-w-[480px] xl:max-w-[550px] 2xl:max-w-[630px] text-ink/60 font-normal leading-[1.55] text-[clamp(0.84rem,0.94vw,1.12rem)]">
            ${footer.description}
          </p>
        </div>

        <div class="lg:col-span-6 lg:justify-self-end w-full max-w-[450px] xl:max-w-[520px] 2xl:max-w-[590px]">
          <ul
            class="grid grid-cols-2 gap-4 sm:gap-6"
            aria-label="Tautan media sosial di footer"
          >
            ${socialsMarkup}
          </ul>
        </div>
      </div>
    </div>

    <div class="w-full bg-surface shadow-[0_-11px_10px_0_rgba(255,255,255,0.25)] py-5 sm:py-6 px-6 text-center">
      <p class="text-ink font-normal text-[clamp(0.82rem,0.92vw,1.1rem)]">
        ${footer.copyright}
      </p>
    </div>
  `;
}
