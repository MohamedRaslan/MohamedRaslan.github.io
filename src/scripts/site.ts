import { animate, inView } from 'motion';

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
const reduceBtn = document.querySelector<HTMLButtonElement>('[data-reduce-toggle]');

function paintReduceButton() {
  if (!reduceBtn) return;
  reduceBtn.setAttribute('aria-pressed', String(root.getAttribute('data-reduced') === 'true'));
}

function setReduced(value: boolean) {
  root.setAttribute('data-reduced', String(value));
  try {
    localStorage.setItem('mr-reduced', String(value));
  } catch {
    /* storage unavailable */
  }
  paintReduceButton();
  window.dispatchEvent(new CustomEvent('motionpref', { detail: { reduced: value } }));
}

reduceBtn?.addEventListener('click', () => {
  setReduced(root.getAttribute('data-reduced') !== 'true');
});
paintReduceButton();

/* --------------------------------------------------------------- drawer */
const menuBtn = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const drawer = document.querySelector<HTMLElement>('#mobile-drawer');

menuBtn?.addEventListener('click', () => {
  if (!drawer) return;
  const open = drawer.dataset.open !== 'true';
  drawer.dataset.open = String(open);
  menuBtn.setAttribute('aria-expanded', String(open));
});

/* ---------------------------------------------------- staggered reveals */
const revealEls = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

function settle(el: HTMLElement) {
  el.style.opacity = '1';
  el.style.transform = 'translate3d(0,0,0)';
  el.classList.add('is-in');
}

if (revealEls.length) {
  if (prefersReduced()) {
    revealEls.forEach((el) => el.classList.add('is-in'));
  } else {
    revealEls.forEach((el) => {
      const delay = Number(el.dataset.revealDelay ?? '0') / 1000;
      inView(
        el,
        () => {
          animate(
            el,
            { opacity: [0, 1], y: [22, 0] },
            { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
          );
          el.classList.add('is-in');
        },
        { amount: 0.12, margin: '0px 0px -8% 0px' },
      );
    });
    // Safety net: nothing stays invisible if the observer never fires.
    window.setTimeout(() => {
      revealEls.forEach((el) => {
        if (!el.classList.contains('is-in')) settle(el);
      });
    }, 2500);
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
