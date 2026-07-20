document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- nav scroll state ---------- */
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- mobile menu ---------- */
  const burger = document.getElementById('burger');
  const mobile = document.getElementById('navMobile');
  burger.addEventListener('click', () => {
    const open = mobile.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  mobile.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mobile.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }));

  /* ---------- generic reveal-on-scroll ---------- */
  if (reduceMotion) {
    document.querySelectorAll('.reveal, .reveal-word').forEach(el => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    document.querySelectorAll('.reveal-word').forEach(el => io.observe(el));
  }

  /* ---------- staircase spine draw + active floor ---------- */
  const rail = document.querySelector('.building__rail');
  const spineFill = document.querySelector('.spine-fill');
  const floors = Array.from(document.querySelectorAll('.floor'));

  if (rail && spineFill && floors.length) {
    const updateSpine = () => {
      const rect = rail.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height;
      const scrolled = Math.min(Math.max(vh * 0.6 - rect.top, 0), total);
      const progress = total ? scrolled / total : 0;
      const len = 1000;
      spineFill.style.strokeDashoffset = String(len - len * progress);

      floors.forEach(f => {
        const r = f.getBoundingClientRect();
        const active = r.top < vh * 0.6 && r.bottom > vh * 0.3;
        f.classList.toggle('is-active', active);
      });
    };

    updateSpine();
    window.addEventListener('scroll', updateSpine, { passive: true });
    window.addEventListener('resize', updateSpine);
  }
});
