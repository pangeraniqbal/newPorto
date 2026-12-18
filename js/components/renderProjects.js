const ARROW_ICON_PATH = './assets/icons/arrow-right-dark.svg';

function createDesktopImagePanelMarkup(project, index) {
  return `
    <article
      data-project-trigger="${project.id}"
      data-project-index="${index}"
      class="min-h-screen flex items-center justify-end"
    >
      <figure class="w-full max-w-[465px] xl:max-w-[535px] 2xl:max-w-[610px]">
        <img
          src="${project.image}"
          alt="${project.title}"
          loading="lazy"
          class="block w-full aspect-[720/431] object-cover rounded-[18px] xl:rounded-[21px]"
        />
      </figure>
    </article>
  `;
}

function createMobileCardMarkup(project) {
  return `
    <article
      data-project-card="${project.id}"
      class="flex flex-col gap-5"
    >
      <img
        src="${project.image}"
        alt="${project.title}"
        loading="lazy"
        class="block w-full aspect-[720/431] object-cover rounded-[16px]"
      />

      <div class="text-left">
        <h2 class="font-bold text-ink leading-[1.12] text-[clamp(1.35rem,4vw,2rem)]">
          ${project.title}
        </h2>

        <p class="mt-2.5 text-ink/60 font-normal leading-[1.55] text-[clamp(0.84rem,2vw,1rem)]">
          ${project.description}
        </p>

        <a
          href="${project.linkUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-4 inline-flex items-center gap-3 text-ink font-bold text-[0.95rem] sm:text-[1.05rem] group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          <span>${project.linkLabel}</span>
          <img
            src="${ARROW_ICON_PATH}"
            alt=""
            class="w-[18px] h-auto transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </a>
      </div>
    </article>
  `;
}

export function updateActiveProjectPanel(container, project) {
  if (!container || !project) return;

  const titleEl = container.querySelector('#project-active-title');
  const descEl = container.querySelector('#project-active-desc');
  const linkEl = container.querySelector('#project-active-link');
  const linkLabelEl = container.querySelector('#project-active-link-label');

  if (titleEl) titleEl.textContent = project.title;
  if (descEl) descEl.textContent = project.description;
  if (linkEl) linkEl.href = project.linkUrl;
  if (linkLabelEl) linkLabelEl.textContent = project.linkLabel;
}

export function renderProjects(container, projects) {
  if (!container || !Array.isArray(projects) || projects.length === 0) return;

  const initialProject = projects[0];
  const desktopPanelsMarkup = projects
    .map(createDesktopImagePanelMarkup)
    .join('');
  const mobileCardsMarkup = projects.map(createMobileCardMarkup).join('');

  container.innerHTML = `
    <div class="w-full max-w-[1840px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-[7.5%] py-16 sm:py-20 lg:py-0">
      <!-- Desktop Layout: Sticky Left Column (h-screen centered) + Scrolling Right Panels (min-h-screen each) -->
      <div class="hidden lg:grid lg:grid-cols-12 lg:gap-10 xl:gap-14 items-start">
        <div class="lg:col-span-6 sticky top-0 h-screen flex flex-col justify-center">
          <div id="project-active-panel" class="w-full max-w-[480px] xl:max-w-[540px] 2xl:max-w-[600px]" aria-live="polite">
            <h2
              id="project-active-title"
              class="font-bold text-ink leading-[1.12] text-[clamp(1.55rem,2.5vw,3.05rem)]"
            >
              ${initialProject.title}
            </h2>

            <p
              id="project-active-desc"
              class="mt-4 text-ink/60 font-normal leading-[1.55] text-[clamp(0.85rem,0.96vw,1.15rem)]"
            >
              ${initialProject.description}
            </p>

            <a
              id="project-active-link"
              href="${initialProject.linkUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="mt-5 inline-flex items-center gap-3 text-ink font-bold text-[clamp(0.925rem,1.02vw,1.2rem)] group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              <span id="project-active-link-label">${initialProject.linkLabel}</span>
              <img
                src="${ARROW_ICON_PATH}"
                alt=""
                class="w-[18px] xl:w-[22px] h-auto transition-transform duration-200 group-hover:translate-x-1.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div class="lg:col-span-6 flex flex-col">
          ${desktopPanelsMarkup}
        </div>
      </div>

      <!-- Mobile & Tablet Layout: Standard Vertical Stacked Cards -->
      <div class="flex flex-col gap-12 sm:gap-16 lg:hidden">
        ${mobileCardsMarkup}
      </div>
    </div>
  `;
}
