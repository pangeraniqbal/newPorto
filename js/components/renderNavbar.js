function createDesktopLinkMarkup(item, isActive) {
  const baseClass =
    'inline-flex items-center justify-center font-bold whitespace-nowrap transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink';
  const stateClass = isActive
    ? 'bg-ink text-surface text-[15px] xl:text-[17px] px-4 xl:px-5 h-[52px] xl:h-[57px] rounded-[14px] xl:rounded-[16px]'
    : 'text-ink/35 hover:text-ink text-[13px] xl:text-[14px] px-2 h-[46px] xl:h-[51px] rounded-[12px]';

  return `
    <li>
      <a
        href="${item.href}"
        data-nav-link="${item.id}"
        ${isActive ? 'aria-current="page"' : ''}
        class="${baseClass} ${stateClass}"
      >
        ${item.label}
      </a>
    </li>
  `;
}

function createMobileLinkMarkup(item, isActive) {
  const stateClass = isActive
    ? 'bg-ink text-surface'
    : 'text-ink/70 hover:bg-muted/30 hover:text-ink';

  return `
    <li>
      <a
        href="${item.href}"
        data-mobile-nav-link="${item.id}"
        ${isActive ? 'aria-current="page"' : ''}
        class="block w-full px-4 py-3 rounded-xl font-bold text-[15px] transition-colors ${stateClass}"
      >
        ${item.label}
      </a>
    </li>
  `;
}

export function closeMobileMenu(container) {
  if (!container) return;

  const toggleBtn = container.querySelector('#mobile-menu-toggle');
  const mobileMenu = container.querySelector('#mobile-menu');
  const iconOpen = container.querySelector('#menu-icon-open');
  const iconClose = container.querySelector('#menu-icon-close');

  if (!toggleBtn || !mobileMenu) return;

  mobileMenu.classList.add('hidden');
  toggleBtn.setAttribute('aria-expanded', 'false');
  toggleBtn.setAttribute('aria-label', 'Buka menu navigasi');
  iconOpen?.classList.remove('hidden');
  iconClose?.classList.add('hidden');
}

export function setActiveNavItem(container, activeId) {
  if (!container) return;

  const desktopLinks = container.querySelectorAll('[data-nav-link]');
  desktopLinks.forEach((link) => {
    const isActive = link.dataset.navLink === activeId;
    link.classList.toggle('bg-ink', isActive);
    link.classList.toggle('text-surface', isActive);
    link.classList.toggle('text-[15px]', isActive);
    link.classList.toggle('xl:text-[17px]', isActive);
    link.classList.toggle('px-4', isActive);
    link.classList.toggle('xl:px-5', isActive);
    link.classList.toggle('h-[52px]', isActive);
    link.classList.toggle('xl:h-[57px]', isActive);
    link.classList.toggle('rounded-[14px]', isActive);
    link.classList.toggle('xl:rounded-[16px]', isActive);

    link.classList.toggle('text-ink/35', !isActive);
    link.classList.toggle('hover:text-ink', !isActive);
    link.classList.toggle('text-[13px]', !isActive);
    link.classList.toggle('xl:text-[14px]', !isActive);
    link.classList.toggle('px-2', !isActive);
    link.classList.toggle('h-[46px]', !isActive);
    link.classList.toggle('xl:h-[51px]', !isActive);
    link.classList.toggle('rounded-[12px]', !isActive);

    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  const mobileLinks = container.querySelectorAll('[data-mobile-nav-link]');
  mobileLinks.forEach((link) => {
    const isActive = link.dataset.mobileNavLink === activeId;
    link.classList.toggle('bg-ink', isActive);
    link.classList.toggle('text-surface', isActive);
    link.classList.toggle('text-ink/70', !isActive);
    link.classList.toggle('hover:bg-muted/30', !isActive);
    link.classList.toggle('hover:text-ink', !isActive);

    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

function bindMobileMenuToggle(container) {
  const toggleBtn = container.querySelector('#mobile-menu-toggle');
  const mobileMenu = container.querySelector('#mobile-menu');
  const iconOpen = container.querySelector('#menu-icon-open');
  const iconClose = container.querySelector('#menu-icon-close');

  if (!toggleBtn || !mobileMenu) return;

  toggleBtn.addEventListener('click', () => {
    const nextOpen = toggleBtn.getAttribute('aria-expanded') !== 'true';
    mobileMenu.classList.toggle('hidden', !nextOpen);
    toggleBtn.setAttribute('aria-expanded', String(nextOpen));
    toggleBtn.setAttribute(
      'aria-label',
      nextOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
    );
    iconOpen?.classList.toggle('hidden', nextOpen);
    iconClose?.classList.toggle('hidden', !nextOpen);
  });

  document.addEventListener('keydown', (event) => {
    if (
      event.key === 'Escape' &&
      toggleBtn.getAttribute('aria-expanded') === 'true'
    ) {
      closeMobileMenu(container);
      toggleBtn.focus();
    }
  });
}

export function renderNavbar(container, data) {
  if (!container || !data) return;

  const { brand, items } = data;
  const desktopItemsMarkup = items
    .map((item, index) => createDesktopLinkMarkup(item, index === 0))
    .join('');
  const mobileItemsMarkup = items
    .map((item, index) => createMobileLinkMarkup(item, index === 0))
    .join('');

  container.innerHTML = `
    <div class="nav-shell bg-muted/25 rounded-full h-[46px] xl:h-[51px] px-4 sm:px-6 xl:px-7 grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center">
      <a
        href="${brand.href}"
        data-nav-brand
        class="justify-self-start inline-flex items-center gap-2 sm:gap-2.5 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink rounded-md"
        aria-label="${brand.name} — Kembali ke atas"
      >
        <img
          src="${brand.logo}"
          alt=""
          class="w-[26px] xl:w-[32px] h-auto shrink-0"
          aria-hidden="true"
        />
        <span class="text-[13px] xl:text-[14px] font-bold tracking-[0.02em] text-ink">
          ${brand.name}
        </span>
      </a>

      <ul class="hidden md:flex items-center justify-center justify-self-center gap-6 lg:gap-9 xl:gap-11 h-[52px] xl:h-[57px] -my-[3px]">
        ${desktopItemsMarkup}
      </ul>

      <div class="hidden md:block" aria-hidden="true"></div>

      <button
        id="mobile-menu-toggle"
        type="button"
        aria-label="Buka menu navigasi"
        aria-expanded="false"
        aria-controls="mobile-menu"
        class="md:hidden justify-self-end inline-flex items-center justify-center w-9 h-9 rounded-full text-ink hover:bg-ink/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        <svg
          id="menu-icon-open"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.2"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <line x1="4" y1="7" x2="20" y2="7" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="17" x2="20" y2="17" />
        </svg>
        <svg
          id="menu-icon-close"
          class="hidden"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.2"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <line x1="6" y1="6" x2="18" y2="18" />
          <line x1="18" y1="6" x2="6" y2="18" />
        </svg>
      </button>
    </div>

    <div
      id="mobile-menu"
      class="md:hidden hidden mt-3 rounded-2xl bg-surface/95 nav-shell border border-ink/10 p-3 shadow-lg"
    >
      <ul class="flex flex-col gap-1">
        ${mobileItemsMarkup}
      </ul>
    </div>
  `;

  bindMobileMenuToggle(container);
}
