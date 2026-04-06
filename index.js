// ===========================
// INDEX.JS – HOMEPAGE
// ===========================

document.addEventListener('DOMContentLoaded', () => {
  renderFeatured();
  initCounters();
  initScrollAnimations();
});

function renderFeatured() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;
  const props = getProperties().filter(p => p.availability === 'Disponible').slice(0, 6);
  grid.innerHTML = props.map(p => buildPropertyCard(p)).join('');
}

// COUNTER ANIMATION
function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const start = performance.now();
  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(ease * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target + (el.closest('.stat-item')?.querySelector('.stat-label')?.textContent === '% Satisfaction' ? '' : '+');
  };
  requestAnimationFrame(update);
}

// SCROLL ANIMATIONS
function initScrollAnimations() {
  const els = document.querySelectorAll('.property-card, .testimonial-card, .why-list li, .contact-info-item, .stat-item');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.animationDelay = `${i * 0.07}s`;
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
}

// Also animate after render
setTimeout(() => {
  document.querySelectorAll('.property-card').forEach((el, i) => {
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, i * 80);
  });
}, 700);

// QUICK SEARCH (redirects to rentals)
function quickSearch() {
  const type = document.getElementById('sType')?.value || '';
  const rooms = document.getElementById('sRooms')?.value || '';
  const price = document.getElementById('sPrice')?.value || '';
  let url = 'rentals.html?';
  if (type) url += `type=${encodeURIComponent(type)}&`;
  if (rooms) url += `rooms=${rooms}&`;
  if (price) url += `price=${price}&`;
  const btn = document.getElementById('searchBtn');
  if (btn) btn.href = url.replace(/&$/, '');
}
