// ===========================
// DETAIL.JS – PROPERTY DETAIL
// ===========================

let currentProp = null;
let currentImageIndex = 0;
let propImages = [];

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  if (!id) { window.location.href = 'rentals.html'; return; }

  const props = getProperties();
  currentProp = props.find(p => p.id === id);
  if (!currentProp) { window.location.href = 'rentals.html'; return; }

  renderDetail(currentProp);
  renderSimilar(currentProp, props);
  initFavState(id);
});

function renderDetail(prop) {
  document.title = `${prop.name} – RésidenceDuSoleil`;

  // Breadcrumb
  const bc = document.getElementById('breadcrumbName');
  if (bc) bc.textContent = prop.name;

  // Images
  propImages = prop.images?.length ? prop.images : [prop.image];
  currentImageIndex = 0;
  updateMainImage();
  renderThumbs();

  // Info
  setEl('detailType', prop.type);
  setEl('detailName', prop.name);
  setEl('detailRooms', prop.rooms);
  setEl('detailSize', prop.size);
  setEl('detailPrice', Number(prop.price).toLocaleString('fr-TN'));
  setEl('detailDesc', prop.description || 'Belle propriété disponible à la location.');

  const availEl = document.getElementById('detailAvail');
  const dotEl = document.getElementById('availDot');
  if (availEl) availEl.textContent = prop.availability;
  if (dotEl) dotEl.className = `fas fa-circle ${prop.availability === 'Disponible' ? 'avail-dot-available' : 'avail-dot-rented'}`;

  // Features
  const featGrid = document.getElementById('detailFeatures');
  if (featGrid && prop.features) {
    featGrid.innerHTML = prop.features.map(f => {
      const info = FEATURE_ICONS[f];
      return info ? `<span class="feature-tag"><i class="fas ${info.icon}"></i>${info.label}</span>` : '';
    }).join('');
  }

  // Disable booking if rented
  if (prop.availability === 'Loué') {
    const bookBtn = document.getElementById('bookBtn');
    if (bookBtn) {
      bookBtn.disabled = true;
      bookBtn.style.opacity = '0.5';
      bookBtn.innerHTML = '<i class="fas fa-times-circle"></i> Non disponible à la location';
    }
  }
}

function setEl(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function updateMainImage() {
  const img = document.getElementById('mainImage');
  const counter = document.getElementById('galleryCounter');
  if (img) {
    img.style.opacity = '0';
    img.src = propImages[currentImageIndex];
    img.onload = () => { img.style.opacity = '1'; img.style.transition = 'opacity 0.3s'; };
    img.onerror = () => { img.src = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80'; img.style.opacity = '1'; };
  }
  if (counter) counter.textContent = `${currentImageIndex + 1} / ${propImages.length}`;

  // Update thumb active state
  document.querySelectorAll('.gallery-thumb').forEach((t, i) => {
    t.classList.toggle('active', i === currentImageIndex);
  });
}

function renderThumbs() {
  const container = document.getElementById('galleryThumbs');
  if (!container) return;
  container.innerHTML = propImages.map((img, i) => `
    <div class="gallery-thumb ${i === 0 ? 'active' : ''}" onclick="setImage(${i})">
      <img src="${img}" alt="Photo ${i + 1}" loading="lazy" />
    </div>
  `).join('');
}

function setImage(i) {
  currentImageIndex = i;
  updateMainImage();
}

function prevImage() {
  currentImageIndex = (currentImageIndex - 1 + propImages.length) % propImages.length;
  updateMainImage();
}

function nextImage() {
  currentImageIndex = (currentImageIndex + 1) % propImages.length;
  updateMainImage();
}

// KEYBOARD NAVIGATION
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') prevImage();
  if (e.key === 'ArrowRight') nextImage();
});

// FAVORITES
function initFavState(id) {
  const favs = getFavorites();
  const isFav = favs.includes(id);
  const btn = document.getElementById('favBtn');
  const icon = document.getElementById('favIcon');
  if (btn) btn.classList.toggle('active', isFav);
  if (icon) icon.className = isFav ? 'fas fa-heart' : 'far fa-heart';
}

function toggleFav() {
  if (!currentProp) return;
  const isNowFav = toggleFavorite(currentProp.id);
  const btn = document.getElementById('favBtn');
  const icon = document.getElementById('favIcon');
  if (btn) btn.classList.toggle('active', isNowFav);
  if (icon) icon.className = isNowFav ? 'fas fa-heart' : 'far fa-heart';
  showToast(isNowFav ? '❤️ Ajouté aux favoris' : '🤍 Retiré des favoris');
}

// BOOKING FORM
function submitBooking(e) {
  e.preventDefault();
  if (!currentProp) return;

  const booking = {
    id: Date.now(),
    propertyId: currentProp.id,
    propertyName: currentProp.name,
    name: document.getElementById('bookName').value,
    phone: document.getElementById('bookPhone').value,
    duration: document.getElementById('bookDuration').value,
    date: document.getElementById('bookDate').value,
    message: document.getElementById('bookMessage').value,
    status: 'pending',
    submittedAt: new Date().toISOString()
  };

  const bookings = getBookings();
  bookings.push(booking);
  saveBookings(bookings);

  // Show success
  document.getElementById('bookingForm').classList.add('hidden');
  document.getElementById('bookingSuccess').classList.remove('hidden');
  showToast('✅ Demande envoyée avec succès !', 'success');
  updateNotifBadge();
}

// SIMILAR PROPERTIES
function renderSimilar(prop, props) {
  const grid = document.getElementById('similarGrid');
  if (!grid) return;
  const similar = props
    .filter(p => p.id !== prop.id && p.type === prop.type)
    .slice(0, 3);
  if (similar.length === 0) {
    document.querySelector('.similar-section').style.display = 'none';
    return;
  }
  grid.innerHTML = similar.map(p => buildPropertyCard(p)).join('');
  // Fix links
  grid.querySelectorAll('.card-btn').forEach(btn => {
    btn.onclick = (e) => {
      const cardId = btn.closest('.property-card')?.id?.replace('card-', '');
      if (cardId) window.location.href = `property.html?id=${cardId}`;
      e.preventDefault();
    };
  });
}
