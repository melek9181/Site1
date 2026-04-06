// ===========================
// APP.JS – SHARED UTILITIES
// ===========================

// THEME
function toggleTheme() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const newTheme = isDark ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('rds_theme', newTheme);
  document.getElementById('themeToggle').innerHTML =
    newTheme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
}

function initTheme() {
  const saved = localStorage.getItem('rds_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  const btn = document.getElementById('themeToggle');
  if (btn) btn.innerHTML = saved === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
}

// NAV
function toggleNav() {
  const links = document.getElementById('navLinks');
  links.classList.toggle('open');
}

// NAVBAR SCROLL
function initNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// NOTIFICATIONS
function toggleNotifications() {
  const panel = document.getElementById('notif-panel');
  if (panel) panel.classList.toggle('hidden');
}

function updateNotifBadge() {
  const bookings = getBookings();
  const pending = bookings.filter(b => b.status === 'pending').length;
  const countEl = document.getElementById('notif-count');
  const notifList = document.getElementById('notif-list');
  if (countEl) countEl.textContent = pending;
  if (notifList) {
    if (pending === 0) {
      notifList.innerHTML = '<p class="no-notif">Aucune notification</p>';
    } else {
      const recent = bookings.filter(b => b.status === 'pending').slice(-5).reverse();
      notifList.innerHTML = recent.map(b => `
        <div class="notif-item">
          <strong>${b.name}</strong> demande <em>${b.propertyName}</em>
          <div style="font-size:0.75rem;color:var(--text-muted);margin-top:0.2rem">${formatDate(b.date)}</div>
        </div>
      `).join('');
    }
  }
}

// PROPERTY CARD BUILDER
function buildPropertyCard(prop, isAdmin = false) {
  const favs = getFavorites();
  const isFav = favs.includes(prop.id);
  const isAvail = prop.availability === 'Disponible';
  const featureTags = (prop.features || []).slice(0, 3).map(f => {
    const info = FEATURE_ICONS[f];
    return info ? `<span class="card-meta-item"><i class="fas ${info.icon}"></i>${info.label}</span>` : '';
  }).join('');

  return `
    <div class="property-card" id="card-${prop.id}">
      <div class="card-image">
        <img src="${prop.image || prop.images?.[0] || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&q=60'}"
          alt="${prop.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&q=60'" />
        <span class="card-badge ${isAvail ? 'badge-available' : 'badge-rented'}">
          ${isAvail ? '● Disponible' : '● Loué'}
        </span>
        <span class="card-type">${prop.type}</span>
        <button class="card-fav ${isFav ? 'active' : ''}" onclick="handleFav(event, ${prop.id})" title="${isFav ? 'Retirer des favoris' : 'Ajouter aux favoris'}">
          <i class="${isFav ? 'fas' : 'far'} fa-heart"></i>
        </button>
      </div>
      <div class="card-body">
        <h3 class="card-title">${prop.name}</h3>
        <div class="card-meta">
          <span class="card-meta-item"><i class="fas fa-bed"></i>${prop.rooms} ch.</span>
          <span class="card-meta-item"><i class="fas fa-expand-arrows-alt"></i>${prop.size} m²</span>
          ${featureTags}
        </div>
        <div class="card-footer">
          <div class="card-price">${Number(prop.price).toLocaleString('fr-TN')} <small>DT/mois</small></div>
          <a href="../property.html?id=${prop.id}" class="card-btn" onclick="if(window.location.pathname.includes('property'))return false; window.location.href='${window.location.pathname.includes('admin') ? '../' : ''}property.html?id=${prop.id}'; return false;">
            Voir <i class="fas fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>
  `;
}

function handleFav(e, id) {
  e.preventDefault(); e.stopPropagation();
  const isNowFav = toggleFavorite(id);
  const btn = e.currentTarget;
  btn.classList.toggle('active', isNowFav);
  const icon = btn.querySelector('i');
  icon.className = isNowFav ? 'fas fa-heart' : 'far fa-heart';
  showToast(isNowFav ? '❤️ Ajouté aux favoris' : '🤍 Retiré des favoris');
}

// TOAST
function showToast(msg, type = 'info') {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.className = `toast ${type}`;
  toast.classList.remove('hidden');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.add('hidden'), 3000);
}

// LOADING
function hideLoading() {
  const el = document.getElementById('loading');
  if (el) { el.classList.add('hidden'); }
}

// DATE FORMAT
function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

// CONTACT INFO (dynamic from settings)
function loadContactInfo() {
  const s = getSettings();
  const addr = document.getElementById('contact-address');
  const phone = document.getElementById('contact-phone');
  const email = document.getElementById('contact-email');
  if (addr) addr.textContent = s.address;
  if (phone) phone.textContent = s.phone;
  if (email) email.textContent = s.email;
}

function sendContact(e) {
  e.preventDefault();
  showToast('✅ Message envoyé avec succès !', 'success');
  e.target.reset();
}

// INIT
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbar();
  loadContactInfo();
  updateNotifBadge();
  setTimeout(hideLoading, 600);
});

// Close notif panel on outside click
document.addEventListener('click', (e) => {
  const bell = document.getElementById('notification-bell');
  const panel = document.getElementById('notif-panel');
  if (panel && bell && !bell.contains(e.target) && !panel.contains(e.target)) {
    panel.classList.add('hidden');
  }
});
