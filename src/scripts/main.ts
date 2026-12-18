/**
 * Interactive behaviour — vanilla JS, no dependencies.
 * Handles: theme toggle, mobile menu, scroll reveal, stat counters,
 * navbar state and active-section highlighting.
 */
import { withBase } from '../config';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;

/* ---------------------------------------------------------------------------
   1. Theme toggle (localStorage holds ONLY this preference)
   ------------------------------------------------------------------------ */
const themeToggle = document.getElementById('theme-toggle');

function syncThemeLabel() {
  if (!themeToggle) return;
  const isDark = root.classList.contains('dark');
  themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  themeToggle.setAttribute('aria-pressed', String(isDark));
}

syncThemeLabel();

themeToggle?.addEventListener('click', () => {
  const isDark = root.classList.toggle('dark');
  try {
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  } catch {
    /* private mode — theme simply will not persist */
  }
  syncThemeLabel();
  window.dispatchEvent(new CustomEvent('themechange'));
});

/* ---------------------------------------------------------------------------
   2. Mobile menu
   ------------------------------------------------------------------------ */
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const iconOpen = document.getElementById('menu-icon-open');
const iconClose = document.getElementById('menu-icon-close');

function setMenu(open: boolean) {
  if (!mobileMenu || !menuToggle) return;
  mobileMenu.classList.toggle('hidden', !open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  iconOpen?.classList.toggle('hidden', open);
  iconClose?.classList.toggle('hidden', !open);
}

menuToggle?.addEventListener('click', () => {
  setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
});

// Close after choosing a link, on Escape, on resize to desktop, or outside click.
mobileMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

const desktopQuery = window.matchMedia('(min-width: 1024px)');
desktopQuery.addEventListener('change', (event) => {
  if (event.matches) setMenu(false);
});

document.addEventListener('click', (event) => {
  if (!mobileMenu || mobileMenu.classList.contains('hidden')) return;
  const target = event.target as Node;
  if (!mobileMenu.contains(target) && !menuToggle?.contains(target)) setMenu(false);
});

/* ---------------------------------------------------------------------------
   3. Scroll reveal (IntersectionObserver, unobserve after reveal)
   ------------------------------------------------------------------------ */
const revealItems = document.querySelectorAll<HTMLElement>('[data-reveal]');

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  revealItems.forEach((el) => el.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -4% 0px', threshold: 0 }
  );
  revealItems.forEach((el) => revealObserver.observe(el));

  // Safety net: never leave content hidden if the observer never fires.
  window.setTimeout(() => {
    revealItems.forEach((el) => el.classList.add('is-visible'));
    revealObserver.disconnect();
  }, 2200);
}
root.dataset.revealReady = '1';

/* ---------------------------------------------------------------------------
   3b. Card spotlight — follows the pointer on fine-pointer devices only
   ------------------------------------------------------------------------ */
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (finePointer && !prefersReducedMotion) {
  document.querySelectorAll<HTMLElement>('.card').forEach((card) => {
    let frame = 0;
    let pointerEvent: PointerEvent | null = null;

    const paint = () => {
      frame = 0;
      if (!pointerEvent) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--spot-x', `${pointerEvent.clientX - rect.left}px`);
      card.style.setProperty('--spot-y', `${pointerEvent.clientY - rect.top}px`);
    };

    card.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      pointerEvent = event;
      if (!frame) frame = requestAnimationFrame(paint);
    });
  });
}

/* ---------------------------------------------------------------------------
   4. Stat counters — count up once when visible
   ------------------------------------------------------------------------ */
const counters = document.querySelectorAll<HTMLElement>('[data-counter]');

function animateCounter(el: HTMLElement) {
  const target = Number(el.dataset.target || 0);
  const decimals = Number(el.dataset.decimals || 0);

  if (prefersReducedMotion || !Number.isFinite(target) || target === 0) {
    el.textContent = target.toFixed(decimals);
    return;
  }

  const duration = 1200;
  const start = performance.now();

  const step = (now: number) => {
    const progress = Math.min((now - start) / duration, 1);
    // easeOutCubic
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = (target * eased).toFixed(decimals);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target.toFixed(decimals);
  };

  requestAnimationFrame(step);
}

if ('IntersectionObserver' in window) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target as HTMLElement);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );
  counters.forEach((el) => counterObserver.observe(el));
} else {
  counters.forEach((el) => animateCounter(el));
}

/* ---------------------------------------------------------------------------
   5. Navbar: shadow on scroll + active section link
   ------------------------------------------------------------------------ */
const nav = document.getElementById('site-nav');
const progress = document.getElementById('scroll-progress');
const mobileCta = document.getElementById('mobile-cta');
const heroSection = document.getElementById('top');
const contactSection = document.getElementById('contact');
let contactInView = false;

function updateMobileCta() {
  if (!mobileCta) return;
  const heroThreshold = (heroSection?.offsetHeight ?? 600) * 0.6;
  const doc = document.documentElement;
  const nearBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 120;
  const show = window.scrollY > heroThreshold && !contactInView && !nearBottom;
  mobileCta.classList.toggle('is-visible', show);
  mobileCta.setAttribute('aria-hidden', String(!show));
}

if ('IntersectionObserver' in window && contactSection) {
  const contactObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        contactInView = entry.isIntersecting;
        updateMobileCta();
      });
    },
    { rootMargin: '0px 0px -35% 0px', threshold: 0 }
  );
  contactObserver.observe(contactSection);
}

const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'));
const sections = navLinks
  .map((link) => {
    const id = (link.getAttribute('href') || '').split('#')[1];
    return id ? document.getElementById(id) : null;
  })
  .filter((el): el is HTMLElement => !!el);

function setActive(id: string) {
  navLinks.forEach((link) => {
    const active = (link.getAttribute('href') || '').endsWith(`#${id}`);
    link.classList.toggle('text-ink', active);
    link.classList.toggle('bg-surface-2', active);
    link.classList.toggle('text-muted', !active);
    if (active) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
}

let ticking = false;

function updateActiveSection() {
  const activationLine = 140;
  let current = '';
  let deepestTop = -Infinity;

  // Only a section that actually contains the activation line can be active.
  // When nav targets are nested (#brief inside #contact), pick the deepest one.
  for (const section of sections) {
    const rect = section.getBoundingClientRect();
    if (rect.top <= activationLine && rect.bottom > activationLine && rect.top > deepestTop) {
      deepestTop = rect.top;
      current = section.id;
    }
  }

  setActive(current);
}

function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const scrolled = window.scrollY > 12;
    nav?.classList.toggle('shadow-lift', scrolled);
    nav?.classList.toggle('border-accent/20', scrolled);

    updateActiveSection();

    if (progress) {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      progress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    updateMobileCta();

    ticking = false;
  });
}

window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll, { passive: true });
onScroll();

/* ---------------------------------------------------------------------------
   6. Smooth-scroll anchors that also work with a base path
   ------------------------------------------------------------------------ */
document.addEventListener('click', (event) => {
  const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="#"]');
  if (!anchor) return;
  const href = anchor.getAttribute('href') || '';
  const hash = href.split('#')[1];
  if (!hash) return;

  const isSamePage = href.startsWith('#') || href === withBase(`/#${hash}`) || href === `/#${hash}`;
  if (!isSamePage) return;

  const target = document.getElementById(hash);
  if (!target) return;

  event.preventDefault();
  target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
  history.replaceState(null, '', `${withBase('/')}#${hash}`);
  setMenu(false);
});