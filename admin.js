// ===========================
// ADMIN.JS – DASHBOARD
// ===========================

// AUTH GUARD
if (localStorage.getItem('adminLoggedIn') !== 'true') {
  window.location.href = 'login.html';
}

let currentFilter = 'all';
let sidebarOpen = true;

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  loadDashboardStats();
  renderAdminProperties();
  renderBookings();
  loadSettings();
  updatePendingBadge();
});

// SIDEBAR TOGGLE
function toggleSidebar() {
  sidebarOpen = !sidebarOpen;
  const sidebar = document.getElementById('adminSidebar');
  const topbar = document.querySelector('.admin-topbar');
  const main = document.querySelector('.admin-main');
  sidebar.classList.toggle('collapsed', !sidebarOpen);
  sidebar.classList.toggle('open', sidebarOpen);
  topbar.classList.toggle('expanded', !sidebarOpen);
  main.classList.toggle('expanded', !sidebarOpen);
}

// SECTION NAVIGATION
function showSection(name, el) {
  document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const section = document.getElementById(`section-${name}`);
  if (section) section.classList.add('active');
  if (el) el.classList.add('active');
  const titles = { stats: 'Tableau de bord', properties: 'Propriétés', bookings: 'Demandes', settings: 'Paramètres' };
  const tb = document.getElementById('topbarTitle');
  if (tb) tb.textContent = titles[name] || name;
  if (name === 'bookings') renderBookings();
  if (name === 'properties') renderAdminProperties();
}

// STATS
function loadDashboardStats() {
  const props = getProperties();
  const bookings = getBookings();
  const available = props.filter(p => p.availability === 'Disponible').length;
  const rented = props.filter(p => p.availability === 'Loué').length;

  setEl('statTotal', props.length);
  setEl('statAvail', available);
  setEl('statRented', rented);
  setEl('statRequests', bookings.length);
  setEl('adminNotifCount', bookings.filter(b => b.status === 'pending').length);

  renderRecentBookings(bookings);
  renderTypeChart(props);
}

function setEl(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function renderRecentBookings(bookings) {
  const el = document.getElementById('recentBookings');
  if (!el) return;
  const recent = [...bookings].reverse().slice(0, 5);
  if (recent.length === 0) {
    el.innerHTML = '<p style="color:var(--text-muted);font-size:0.88rem;">Aucune demande pour le moment.</p>';
    return;
  }
  el.innerHTML = recent.map(b => `
    <div class="recent-booking-item">
      <div class="rb-avatar">${b.name?.[0]?.toUpperCase() || '?'}</div>
      <div class="rb-info">
        <div class="rb-name">${b.name}</div>
        <div class="rb-sub">${b.propertyName} · ${b.duration}</div>
      </div>
      <span class="rb-status status-${b.status}">${statusLabel(b.status)}</span>
    </div>
  `).join('');
}

function renderTypeChart(props) {
  const el = document.getElementById('typeChart');
  if (!el) return;
  const types = { Appartement: 0, Studio: 0, Villa: 0 };
  props.forEach(p => { if (types[p.type] !== undefined) types[p.type]++; });
  const total = props.length || 1;
  el.innerHTML = Object.entries(types).map(([type, count]) => `
    <div class="chart-bar-item">
      <div class="chart-bar-label"><span>${type}</span><span>${count}</span></div>
      <div class="chart-bar-track">
        <div class="chart-bar-fill" style="width: ${(count/total*100).toFixed(0)}%"></div>
      </div>
    </div>
  `).join('');
}

function statusLabel(s) {
  return { pending: 'En attente', accepted: 'Acceptée', rejected: 'Refusée' }[s] || s;
}

function updatePendingBadge() {
  const bookings = getBookings();
  const pending = bookings.filter(b => b.status === 'pending').length;
  setEl('pendingBadge', pending);
  setEl('adminNotifCount', pending);
}

// PROPERTIES
function renderAdminProperties() {
  const tbody = document.getElementById('propertiesTableBody');
  if (!tbody) return;
  const search = document.getElementById('adminPropSearch')?.value?.toLowerCase() || '';
  let props = getProperties();
  if (search) props = props.filter(p => p.name.toLowerCase().includes(search) || p.type.toLowerCase().includes(search));

  tbody.innerHTML = props.map(p => `
    <tr>
      <td><img class="table-img" src="${p.image || p.images?.[0] || ''}" alt="${p.name}" onerror="this.src='https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=100&q=60'" /></td>
      <td><strong>${p.name}</strong></td>
      <td>${p.type}</td>
      <td>${p.rooms}</td>
      <td>${p.size} m²</td>
      <td><strong>${Number(p.price).toLocaleString('fr-TN')} DT</strong></td>
      <td>
        <span class="table-status ${p.availability === 'Disponible' ? 'status-avail' : 'status-rented'}">
          ● ${p.availability}
        </span>
      </td>
      <td>
        <div class="table-actions">
          <button class="action-btn btn-edit" onclick="editProperty(${p.id})" title="Modifier"><i class="fas fa-edit"></i></button>
          <button class="action-btn btn-toggle" onclick="togglePropAvail(${p.id})" title="Changer disponibilité">
            ${p.availability === 'Disponible' ? 'Louer' : 'Libérer'}
          </button>
          <button class="action-btn btn-delete" onclick="deleteProperty(${p.id})" title="Supprimer"><i class="fas fa-trash"></i></button>
        </div>
      </td>
    </tr>
  `).join('');
}

// PROPERTY MODAL
function openPropertyModal(prop = null) {
  clearModal();
  if (prop) {
    document.getElementById('modalTitle').textContent = 'Modifier la propriété';
    document.getElementById('propId').value = prop.id;
    document.getElementById('propName').value = prop.name;
    document.getElementById('propType').value = prop.type;
    document.getElementById('propRooms').value = prop.rooms;
    document.getElementById('propSize').value = prop.size;
    document.getElementById('propPrice').value = prop.price;
    document.getElementById('propAvail').value = prop.availability;
    document.getElementById('propDesc').value = prop.description || '';
    document.getElementById('propImg').value = prop.image || '';
    document.getElementById('propImgs').value = (prop.images || []).slice(1).join(', ');
    document.querySelectorAll('.prop-feat').forEach(cb => {
      cb.checked = (prop.features || []).includes(cb.value);
    });
  }
  document.getElementById('propertyModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closePropertyModal() {
  document.getElementById('propertyModal').classList.add('hidden');
  document.body.style.overflow = '';
}

function clearModal() {
  document.getElementById('modalTitle').textContent = 'Ajouter une propriété';
  document.getElementById('propId').value = '';
  ['propName','propDesc','propImg','propImgs'].forEach(id => { const el = document.getElementById(id); if(el) el.value=''; });
  document.getElementById('propType').value = 'Appartement';
  document.getElementById('propRooms').value = '';
  document.getElementById('propSize').value = '';
  document.getElementById('propPrice').value = '';
  document.getElementById('propAvail').value = 'Disponible';
  document.querySelectorAll('.prop-feat').forEach(cb => cb.checked = false);
}

function editProperty(id) {
  const prop = getProperties().find(p => p.id === id);
  if (prop) { openPropertyModal(prop); showSection('properties'); }
}

function saveProperty() {
  const id = document.getElementById('propId').value;
  const name = document.getElementById('propName').value.trim();
  const type = document.getElementById('propType').value;
  const rooms = parseInt(document.getElementById('propRooms').value);
  const size = parseInt(document.getElementById('propSize').value);
  const price = parseInt(document.getElementById('propPrice').value);
  const availability = document.getElementById('propAvail').value;
  const description = document.getElementById('propDesc').value.trim();
  const imgMain = document.getElementById('propImg').value.trim();
  const imgExtra = document.getElementById('propImgs').value.split(',').map(s => s.trim()).filter(Boolean);
  const features = [...document.querySelectorAll('.prop-feat:checked')].map(cb => cb.value);

  if (!name || !rooms || !size || !price) {
    showToast('⚠️ Veuillez remplir tous les champs obligatoires', 'error');
    return;
  }

  const props = getProperties();
  const allImages = imgMain ? [imgMain, ...imgExtra] : imgExtra;

  if (id) {
    // Edit
    const idx = props.findIndex(p => p.id === parseInt(id));
    if (idx !== -1) {
      props[idx] = { ...props[idx], name, type, rooms, size, price, availability, description, features,
        image: allImages[0] || props[idx].image, images: allImages.length ? allImages : props[idx].images };
      showToast('✅ Propriété modifiée avec succès', 'success');
    }
  } else {
    // Add
    const newId = Math.max(...props.map(p => p.id), 0) + 1;
    const defaultImg = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80';
    props.push({ id: newId, name, type, rooms, size, price, availability, description, features,
      image: allImages[0] || defaultImg, images: allImages.length ? allImages : [defaultImg] });
    showToast('✅ Propriété ajoutée avec succès', 'success');
  }

  saveProperties(props);
  closePropertyModal();
  renderAdminProperties();
  loadDashboardStats();
}

function deleteProperty(id) {
  if (!confirm('Supprimer cette propriété ? Cette action est irréversible.')) return;
  let props = getProperties().filter(p => p.id !== id);
  saveProperties(props);
  renderAdminProperties();
  loadDashboardStats();
  showToast('🗑️ Propriété supprimée', 'error');
}

function togglePropAvail(id) {
  const props = getProperties();
  const idx = props.findIndex(p => p.id === id);
  if (idx !== -1) {
    props[idx].availability = props[idx].availability === 'Disponible' ? 'Loué' : 'Disponible';
    saveProperties(props);
    renderAdminProperties();
    loadDashboardStats();
    showToast(`✅ Statut mis à jour: ${props[idx].availability}`);
  }
}

// BOOKINGS
function renderBookings() {
  const list = document.getElementById('bookingsList');
  if (!list) return;
  let bookings = getBookings();
  if (currentFilter !== 'all') bookings = bookings.filter(b => b.status === currentFilter);
  bookings = [...bookings].reverse();

  if (bookings.length === 0) {
    list.innerHTML = `<div class="no-bookings"><i class="fas fa-inbox"></i>Aucune demande ${currentFilter !== 'all' ? statusLabel(currentFilter).toLowerCase() + 'e' : ''}</div>`;
    return;
  }

  list.innerHTML = bookings.map(b => `
    <div class="booking-card ${b.status}" id="booking-${b.id}">
      <div class="booking-info">
        <h4><i class="fas fa-user-circle" style="color:var(--gold);margin-right:0.4rem"></i>${b.name}</h4>
        <div class="booking-detail"><i class="fas fa-home"></i>${b.propertyName}</div>
        <div class="booking-detail"><i class="fas fa-phone"></i>${b.phone}</div>
        <div class="booking-detail"><i class="fas fa-clock"></i>Durée: ${b.duration}</div>
        ${b.date ? `<div class="booking-detail"><i class="fas fa-calendar"></i>Date souhaitée: ${b.date}</div>` : ''}
        ${b.message ? `<div class="booking-detail"><i class="fas fa-comment"></i>${b.message}</div>` : ''}
        <div class="booking-detail" style="margin-top:0.3rem"><i class="fas fa-paper-plane"></i>Envoyée le ${formatDate(b.submittedAt)}</div>
      </div>
      <div class="booking-actions">
        <span class="rb-status status-${b.status}">${statusLabel(b.status)}</span>
        ${b.status === 'pending' ? `
          <button class="btn-accept" onclick="updateBooking(${b.id}, 'accepted')"><i class="fas fa-check"></i>Accepter</button>
          <button class="btn-reject" onclick="updateBooking(${b.id}, 'rejected')"><i class="fas fa-times"></i>Refuser</button>
        ` : ''}
        <button class="btn-del-booking" onclick="deleteBooking(${b.id})"><i class="fas fa-trash"></i></button>
      </div>
    </div>
  `).join('');
}

function filterBookings(filter, el) {
  currentFilter = filter;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  if (el) el.classList.add('active');
  renderBookings();
}

function updateBooking(id, status) {
  const bookings = getBookings();
  const idx = bookings.findIndex(b => b.id === id);
  if (idx !== -1) {
    bookings[idx].status = status;
    saveBookings(bookings);
    renderBookings();
    updatePendingBadge();
    showToast(status === 'accepted' ? '✅ Demande acceptée' : '❌ Demande refusée', status === 'accepted' ? 'success' : 'error');
  }
}

function deleteBooking(id) {
  if (!confirm('Supprimer cette demande ?')) return;
  saveBookings(getBookings().filter(b => b.id !== id));
  renderBookings();
  updatePendingBadge();
  showToast('🗑️ Demande supprimée');
}

function clearAllBookings() {
  if (!confirm('Effacer TOUTES les demandes ? Cette action est irréversible.')) return;
  saveBookings([]);
  renderBookings();
  loadDashboardStats();
  showToast('🗑️ Toutes les demandes ont été supprimées');
}

function resetProperties() {
  if (!confirm('Réinitialiser toutes les propriétés aux valeurs par défaut ?')) return;
  localStorage.removeItem('rds_properties');
  renderAdminProperties();
  loadDashboardStats();
  showToast('✅ Propriétés réinitialisées');
}

// SETTINGS
function loadSettings() {
  const s = getSettings();
  setVal('setSiteTitle', s.siteTitle);
  setVal('setAddress', s.address);
  setVal('setPhone', s.phone);
  setVal('setEmail', s.email);
  setVal('setAdminUser', s.adminUser);
}

function setVal(id, val) {
  const el = document.getElementById(id);
  if (el) el.value = val || '';
}

function saveSettings() {
  const current = getSettings();
  const updated = {
    ...current,
    siteTitle: document.getElementById('setSiteTitle').value,
    address: document.getElementById('setAddress').value,
    phone: document.getElementById('setPhone').value,
    email: document.getElementById('setEmail').value
  };
  localStorage.setItem('rds_settings', JSON.stringify(updated));
  showToast('✅ Paramètres sauvegardés', 'success');
}

function saveCredentials() {
  const user = document.getElementById('setAdminUser').value.trim();
  const pass = document.getElementById('setAdminPass').value;
  const conf = document.getElementById('setAdminPassConf').value;
  if (!user) { showToast('⚠️ Nom d\'utilisateur requis', 'error'); return; }
  if (pass && pass !== conf) { showToast('⚠️ Les mots de passe ne correspondent pas', 'error'); return; }
  const current = getSettings();
  const updated = { ...current, adminUser: user };
  if (pass) updated.adminPass = pass;
  localStorage.setItem('rds_settings', JSON.stringify(updated));
  showToast('✅ Identifiants mis à jour', 'success');
  document.getElementById('setAdminPass').value = '';
  document.getElementById('setAdminPassConf').value = '';
}

// LOGOUT
function adminLogout() {
  localStorage.removeItem('adminLoggedIn');
  window.location.href = 'login.html';
}

// TOAST
function showToast(msg, type = 'info') {
  let toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.className = `toast ${type}`;
  toast.classList.remove('hidden');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.add('hidden'), 3000);
}

// THEME (admin uses same)
function initTheme() {
  const saved = localStorage.getItem('rds_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
}

// DATE FORMAT
function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

// Mobile sidebar
document.addEventListener('click', (e) => {
  const sidebar = document.getElementById('adminSidebar');
  const toggle = document.querySelector('.sidebar-toggle');
  if (window.innerWidth <= 768 && sidebar && toggle &&
      !sidebar.contains(e.target) && !toggle.contains(e.target)) {
    sidebar.classList.remove('open');
  }
});
