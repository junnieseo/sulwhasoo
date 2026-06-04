const initHeroScrollEffect = () => {
  const hero = document.querySelector('.hero');
  const copy = document.querySelector('.hero-copy');
  const overlay = document.querySelector('.hero-video-overlay');

  if (!hero || !copy || !overlay) return;

  const onScroll = () => {
    const scrollY = window.scrollY;
    const limit = Math.min(scrollY, hero.offsetHeight);
    const progress = limit / hero.offsetHeight;

    copy.style.transform = `translateY(${progress * 20}px)`;
    copy.style.opacity = `${1 - progress * 0.45}`;
    overlay.style.opacity = `${Math.max(0.3, 1 - progress * 1.2)}`;
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
};

const initRevealAnimations = () => {
  const revealItems = document.querySelectorAll('[data-reveal]');

  if (!revealItems.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const target = entry.target;
      const delay = target.dataset.delay ?? 0;
      target.style.transitionDelay = `${delay}ms`;
      target.classList.add('is-visible');
      observer.unobserve(target);
    });
  }, {
    threshold: 0.2,
  });

  revealItems.forEach((item) => observer.observe(item));
};

const initPage = () => {
  initHeroScrollEffect();
  initRevealAnimations();
};

document.addEventListener('DOMContentLoaded', initPage);
