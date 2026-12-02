// Nav background once the page is scrolled
const nav = document.querySelector('.nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 24);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Gentle parallax on the hero emblem
const hero = document.querySelector('.hero');
const emblem = document.querySelector('.hero-emblem');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (hero && emblem && !reduceMotion) {
  let frame;
  hero.addEventListener('pointermove', e => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const b = hero.getBoundingClientRect();
      emblem.style.setProperty('--ex', `${(e.clientX - b.left - b.width / 2) * 0.025}px`);
      emblem.style.setProperty('--ey', `${(e.clientY - b.top - b.height / 2) * 0.025}px`);
    });
  });
  hero.addEventListener('pointerleave', () => {
    emblem.style.setProperty('--ex', '0px');
    emblem.style.setProperty('--ey', '0px');
  });
}

// Track cards: open / close details
document.querySelectorAll('.trigger').forEach(button => {
  button.addEventListener('click', () => {
    const open = button.closest('.track').classList.toggle('open');
    button.setAttribute('aria-expanded', open);
  });
});

// Reveal on scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Sign-up form
document.querySelector('.signal-form').addEventListener('submit', e => {
  e.preventDefault();
  e.currentTarget.querySelector('.status').textContent = 'SIGNAL RECEIVED. WE’LL TRANSMIT WHEN CARBONX GOES LIVE.';
  e.currentTarget.reset();
});
