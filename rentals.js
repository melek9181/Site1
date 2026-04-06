// ===========================
// RENTALS.JS – LISTING PAGE
// ===========================

let currentView = 'grid';
let allProperties = [];

document.addEventListener('DOMContentLoaded', () => {
  allProperties = getProperties();
  applyURLFilters();
  applyFilters();
  initScrollAnims();
});

function applyURLFilters() {
  const params = new URLSearchParams(window.location.search);
  const type = params.get('type');
  const rooms = params.get('rooms');
  const price = params.get('price');
  if (type) {
    document.querySelectorAll('.filter-type').forEach(cb => {
      if (cb.value === type) cb.checked = true;
    });
  }
  if (rooms) {
    document.querySelectorAll('.filter-rooms').forEach(cb => {
      if (cb.value === rooms) cb.checked = true;
    });
  }
  if (price) {
    const slider = document.getElementById('filterPrice');
    if (slider) {
      slider.value = price;
      document.getElementById('priceLabel').textContent = price + ' DT';
    }
  }
}

function applyFilters() {
  const search = document.getElementById('filterSearch')?.value?.toLowerCase() || '';
  const selectedTypes = [...document.querySelectorAll('.filter-type:checked')].map(c => c.value);
  const selectedRooms = [...document.querySelectorAll('.filter-rooms:checked')].map(c => parseInt(c.value));
  const maxPrice = parseInt(document.getElementById('filterPrice')?.value || 9999);
  const selectedAvail = [...document.querySelectorAll('.filter-avail:checked')].map(c => c.value);
  const selectedFeats = [...document.querySelectorAll('.filter-feat:checked')].map(c => c.value);
  const sortBy = document.getElementById('sortBy')?.value || 'default';

  let results = [...allProperties];

  // Search
  if (search) {
    results = results.filter(p =>
      p.name.toLowerCase().includes(search) ||
      (p.description || '').toLowerCase().includes(search)
    );
  }

  // Type filter
  if (selectedTypes.length > 0) {
    results = results.filter(p => selectedTypes.includes(p.type));
  }

  // Rooms
  if (selectedRooms.length > 0) {
    results = results.filter(p => {
      if (selectedRooms.includes(4)) {
        return selectedRooms.includes(p.rooms) || p.rooms >= 4;
      }
      return selectedRooms.includes(p.rooms);
    });
  }

  // Price
  results = results.filter(p => p.price <= maxPrice);

  // Availability
  if (selectedAvail.length > 0) {
    results = results.filter(p => selectedAvail.includes(p.availability));
  }

  // Features
  if (selectedFeats.length > 0) {
    results = results.filter(p =>
      selectedFeats.every(f => (p.features || []).includes(f))
    );
  }

  // Sort
  switch (sortBy) {
    case 'price-asc': results.sort((a, b) => a.price - b.price); break;
    case 'price-desc': results.sort((a, b) => b.price - a.price); break;
    case 'rooms': results.sort((a, b) => b.rooms - a.rooms); break;
    case 'size': results.sort((a, b) => b.size - a.size); break;
  }

  renderResults(results);
}

function renderResults(results) {
  const grid = document.getElementById('rentalsGrid');
  const noRes = document.getElementById('noResults');
  const count = document.getElementById('resultsCount');

  if (!grid) return;

  if (results.length === 0) {
    grid.innerHTML = '';
    noRes?.classList.remove('hidden');
    if (count) count.textContent = 'Aucun résultat';
    return;
  }

  noRes?.classList.add('hidden');
  if (count) count.textContent = `${results.length} logement${results.length > 1 ? 's' : ''} trouvé${results.length > 1 ? 's' : ''}`;

  grid.innerHTML = results.map(p => buildPropertyCard(p)).join('');

  // Fix card links for rentals path
  grid.querySelectorAll('.card-btn').forEach(btn => {
    const href = btn.getAttribute('href');
    if (href && !href.startsWith('http')) {
      btn.setAttribute('href', 'property.html?id=' + btn.closest('.property-card').id.replace('card-', ''));
    }
  });
  grid.querySelectorAll('.card-btn').forEach(btn => {
    btn.onclick = (e) => {
      const cardId = btn.closest('.property-card')?.id?.replace('card-', '');
      if (cardId) window.location.href = `property.html?id=${cardId}`;
      e.preventDefault();
    };
  });

  // Animate in
  requestAnimationFrame(() => {
    grid.querySelectorAll('.property-card').forEach((card, i) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, i * 60);
    });
  });
}

function clearFilters() {
  document.querySelectorAll('.filter-type, .filter-rooms, .filter-avail, .filter-feat').forEach(cb => cb.checked = false);
  const slider = document.getElementById('filterPrice');
  if (slider) {
    slider.value = 5000;
    document.getElementById('priceLabel').textContent = '5000 DT';
  }
  const search = document.getElementById('filterSearch');
  if (search) search.value = '';
  const sort = document.getElementById('sortBy');
  if (sort) sort.value = 'default';
  applyFilters();
}

function setView(view) {
  currentView = view;
  const grid = document.getElementById('rentalsGrid');
  grid?.classList.toggle('list-view', view === 'list');
  document.getElementById('viewGrid')?.classList.toggle('active', view === 'grid');
  document.getElementById('viewList')?.classList.toggle('active', view === 'list');
}

function initScrollAnims() {
  // Will animate when results render
}
