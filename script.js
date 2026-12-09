// Reveal each block as it scrolls in. The 'js' class is set inline in the head,
// so a browser without JS never hides anything in the first place.


const items = document.querySelectorAll('.reveal');

if (!('IntersectionObserver' in window)) {
  items.forEach((el) => el.classList.add('in'));
} else {
  const seen = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      seen.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach((el) => seen.observe(el));
}
