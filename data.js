// ===========================
// DATA.JS – SAMPLE DATA & STORAGE
// ===========================

const DEFAULT_PROPERTIES = [
  {
    id: 1,
    name: "Villa Jasmin",
    type: "Villa",
    rooms: 4,
    size: 240,
    price: 3500,
    availability: "Disponible",
    description: "Magnifique villa avec piscine privée, jardin luxuriant et vue panoramique sur la mer. Entièrement meublée avec des matériaux haut de gamme. Idéale pour les familles en quête d'espace et de sérénité.",
    features: ["wifi", "parking", "furnished", "security", "pool", "ac"],
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80"
    ]
  },
  {
    id: 2,
    name: "Appartement Les Orangers",
    type: "Appartement",
    rooms: 3,
    size: 110,
    price: 1800,
    availability: "Disponible",
    description: "Bel appartement lumineux au cœur du quartier résidentiel. Cuisine moderne équipée, grand salon avec balcon, deux salles de bains. Proche de toutes commodités.",
    features: ["wifi", "parking", "furnished", "ac"],
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
      "https://images.unsplash.com/photo-1560440021-33f9b867899d?w=800&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80"
    ]
  },
  {
    id: 3,
    name: "Studio Soleil Levant",
    type: "Studio",
    rooms: 1,
    size: 42,
    price: 650,
    availability: "Disponible",
    description: "Studio moderne et fonctionnel, idéal pour étudiant ou jeune actif. Entièrement rénové avec kitchenette équipée, salle de bain moderne et coin nuit séparé.",
    features: ["wifi", "furnished", "ac"],
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=80"
    ]
  },
  {
    id: 4,
    name: "Villa El Menzah",
    type: "Villa",
    rooms: 5,
    size: 320,
    price: 4800,
    availability: "Loué",
    description: "Villa de prestige dans un quartier calme et verdoyant. Double garage, piscine chauffée, jardin paysager, système domotique intégré. Un espace de vie exceptionnel pour les familles.",
    features: ["wifi", "parking", "security", "pool", "ac"],
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=800&q=80"
    ]
  },
  {
    id: 5,
    name: "Appartement Marina",
    type: "Appartement",
    rooms: 2,
    size: 78,
    price: 1200,
    availability: "Disponible",
    description: "Appartement avec vue mer imprenable depuis le balcon. Situé dans une résidence sécurisée avec ascenseur, accès direct à la plage. Parfait pour une vie entre mer et ville.",
    features: ["wifi", "parking", "security"],
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
      "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=800&q=80"
    ]
  },
  {
    id: 6,
    name: "Studio City Center",
    type: "Studio",
    rooms: 1,
    size: 35,
    price: 550,
    availability: "Loué",
    description: "Studio compact bien agencé, idéalement situé en centre-ville. Accès facile aux transports en commun, commerces et universités à proximité.",
    features: ["wifi", "furnished"],
    image: "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80"
    ]
  },
  {
    id: 7,
    name: "Appartement Golden View",
    type: "Appartement",
    rooms: 3,
    size: 130,
    price: 2200,
    availability: "Disponible",
    description: "Appartement haut standing avec terrasse de 40m². Salon spacieux, 3 chambres, 2 salles de bain. Résidence avec piscine commune et parking souterrain.",
    features: ["wifi", "parking", "furnished", "security", "pool", "ac"],
    image: "https://images.unsplash.com/photo-1560440021-33f9b867899d?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1560440021-33f9b867899d?w=800&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80"
    ]
  },
  {
    id: 8,
    name: "Villa Dar El Aoud",
    type: "Villa",
    rooms: 6,
    size: 450,
    price: 7500,
    availability: "Disponible",
    description: "Villa palatiale avec architecture tunisienne traditionnelle revisitée. 6 chambres suites, patio central avec fontaine, jardin de 800m², staff quarters. Idéale pour une famille ou expatriés.",
    features: ["wifi", "parking", "security", "pool", "ac"],
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80"
    ]
  }
];

const DEFAULT_SETTINGS = {
  siteTitle: "RésidenceDuSoleil",
  address: "Avenue Habib Bourguiba, Tunis 1000",
  phone: "+216 71 000 000",
  email: "contact@residencedusoleil.tn",
  adminUser: "admin",
  adminPass: "admin123"
};

// Storage helpers
function getProperties() {
  const stored = localStorage.getItem('rds_properties');
  if (!stored) {
    localStorage.setItem('rds_properties', JSON.stringify(DEFAULT_PROPERTIES));
    return DEFAULT_PROPERTIES;
  }
  return JSON.parse(stored);
}

function saveProperties(props) {
  localStorage.setItem('rds_properties', JSON.stringify(props));
}

function getBookings() {
  return JSON.parse(localStorage.getItem('rds_bookings') || '[]');
}

function saveBookings(bookings) {
  localStorage.setItem('rds_bookings', JSON.stringify(bookings));
}

function getSettings() {
  const stored = localStorage.getItem('rds_settings');
  if (!stored) {
    localStorage.setItem('rds_settings', JSON.stringify(DEFAULT_SETTINGS));
    return DEFAULT_SETTINGS;
  }
  return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
}

function getFavorites() {
  return JSON.parse(localStorage.getItem('rds_favorites') || '[]');
}

function toggleFavorite(id) {
  let favs = getFavorites();
  if (favs.includes(id)) {
    favs = favs.filter(f => f !== id);
  } else {
    favs.push(id);
  }
  localStorage.setItem('rds_favorites', JSON.stringify(favs));
  return favs.includes(id);
}

// Feature icons mapping
const FEATURE_ICONS = {
  wifi: { icon: 'fa-wifi', label: 'WiFi' },
  parking: { icon: 'fa-car', label: 'Parking' },
  furnished: { icon: 'fa-couch', label: 'Meublé' },
  security: { icon: 'fa-shield-alt', label: 'Sécurité 24h' },
  pool: { icon: 'fa-swimming-pool', label: 'Piscine' },
  ac: { icon: 'fa-snowflake', label: 'Climatisation' }
};
