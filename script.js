const header = document.querySelector('[data-header]');
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('#site-nav');
const root = document.documentElement;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let scrollFrame = null;

const onScroll = () => {
  if (scrollFrame) return;
  scrollFrame = window.requestAnimationFrame(() => {
    header?.classList.toggle('is-scrolled', window.scrollY > 10);
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const progress = Math.min(window.scrollY / maxScroll, 1);
    root.style.setProperty('--scroll-progress', progress.toFixed(4));
    scrollFrame = null;
  });
};

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

window.requestAnimationFrame(() => {
  root.classList.add('motion-ready');
});

menuToggle?.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

siteNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

const tabs = [...document.querySelectorAll('[role="tab"]')];
const panels = [...document.querySelectorAll('[role="tabpanel"]')];

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const targetId = tab.getAttribute('aria-controls');
    tabs.forEach((item) => {
      const selected = item === tab;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    panels.forEach((panel) => {
      const visible = panel.id === targetId;
      panel.hidden = !visible;
      panel.classList.toggle('is-visible', visible);
      if (visible && !reducedMotion.matches) {
        panel.animate(
          [
            { opacity: 0, transform: 'translateY(10px)', filter: 'blur(4px)' },
            { opacity: 1, transform: 'translateY(0)', filter: 'blur(0)' },
          ],
          { duration: 320, easing: 'cubic-bezier(0.25, 1, 0.5, 1)' },
        );
      }
    });
  });

  tab.addEventListener('keydown', (event) => {
    if (!['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const currentIndex = tabs.indexOf(tab);
    const nextTab = tabs[(currentIndex + direction + tabs.length) % tabs.length];
    nextTab.focus();
    nextTab.click();
  });
});

const revealLists = [...document.querySelectorAll('[data-reveal-list]')];
revealLists.forEach((list) => {
  [...list.children].forEach((item, index) => item.style.setProperty('--i', String(index)));
});

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-inview');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.18 },
  );
  revealLists.forEach((list) => revealObserver.observe(list));
} else {
  revealLists.forEach((list) => list.classList.add('is-inview'));
}

const hero = document.querySelector('[data-hero]');
if (hero && window.matchMedia('(pointer: fine)').matches && !reducedMotion.matches) {
  hero.addEventListener('pointermove', (event) => {
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    hero.style.setProperty('--parallax-x', `${(x * -9).toFixed(2)}px`);
    hero.style.setProperty('--parallax-y', `${(y * -7).toFixed(2)}px`);
    hero.style.setProperty('--parallax-card-x', `${(x * 10).toFixed(2)}px`);
    hero.style.setProperty('--parallax-card-y', `${(y * 8).toFixed(2)}px`);
  });

  hero.addEventListener('pointerleave', () => {
    hero.style.setProperty('--parallax-x', '0px');
    hero.style.setProperty('--parallax-y', '0px');
    hero.style.setProperty('--parallax-card-x', '0px');
    hero.style.setProperty('--parallax-card-y', '0px');
  });
}
