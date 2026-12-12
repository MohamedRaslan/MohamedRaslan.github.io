const root = document.documentElement;

const prefersReduced = () =>
  root.getAttribute('data-reduced') === 'true' ||
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------------------------------------------------------- theme */
const themeBtn = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');

function paintThemeButton() {
  if (!themeBtn) return;
  const light = root.getAttribute('data-theme') === 'light';
  themeBtn.setAttribute('aria-pressed', String(light));
  themeBtn.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
}

themeBtn?.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  root.setAttribute('data-theme', next);
  try {
    localStorage.setItem('mr-theme', next);
  } catch {
    /* storage unavailable */
  }
  paintThemeButton();
});
paintThemeButton();

/* -------------------------------------------------------- reduce motion */
/* There is no toggle: the site honours prefers-reduced-motion on its own. */
const reduceBtn = null as HTMLButtonElement | null;

/* --------------------------------------------------------------- drawer */
const menuBtn = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const drawer = document.querySelector<HTMLElement>('#mobile-drawer');

const setDrawerOpen = (open: boolean) => {
  if (!drawer || !menuBtn) return;
  drawer.dataset.open = String(open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
};

menuBtn?.addEventListener('click', () => {
  if (!drawer) return;
  setDrawerOpen(drawer.dataset.open !== 'true');
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && drawer?.dataset.open === 'true') {
    setDrawerOpen(false);
    menuBtn?.focus();
  }
});

document.addEventListener('click', (event) => {
  if (drawer?.dataset.open !== 'true') return;
  const target = event.target as Node | null;
  if (!target) return;
  if (!drawer.contains(target) && !menuBtn?.contains(target)) {
    setDrawerOpen(false);
  }
});

/* ---------------------------------------------------- staggered reveals */
const revealEls = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

if (revealEls.length) {
  if (prefersReduced() || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-in'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' },
    );

    revealEls.forEach((el) => observer.observe(el));

    // Safety net: nothing stays hidden if an observer misses it.
    window.setTimeout(() => {
      revealEls.forEach((el) => el.classList.add('is-in'));
    }, 1400);
  }
}

/* ------------------------------------------------------ copy code blocks */
document.querySelectorAll<HTMLPreElement>('.prose pre').forEach((pre) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'copy-btn';
  button.textContent = 'Copy';
  button.addEventListener('click', async () => {
    const code = pre.querySelector('code')?.textContent ?? '';
    try {
      await navigator.clipboard.writeText(code);
      button.textContent = 'Copied';
    } catch {
      button.textContent = 'Ctrl+C';
    }
    window.setTimeout(() => {
      button.textContent = 'Copy';
    }, 1600);
  });
  pre.appendChild(button);
});

/* ----------------------------------------------- table of contents spy */
const tocLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.toc a[href^="#"]'));

if (tocLinks.length) {
  const targets = tocLinks
    .map((link) => document.getElementById(decodeURIComponent(link.hash.slice(1))))
    .filter((el): el is HTMLElement => Boolean(el));

  const setActive = (id: string) => {
    tocLinks.forEach((link) => {
      const on = decodeURIComponent(link.hash.slice(1)) === id;
      if (on) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (visible) setActive(visible.target.id);
    },
    { rootMargin: '-96px 0px -70% 0px', threshold: [0, 1] },
  );

  targets.forEach((target) => observer.observe(target));
  if (targets[0]) setActive(targets[0].id);
}
