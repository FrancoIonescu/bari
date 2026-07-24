// Datele teraselor din Bari
const terase = [
  // --- IEFTINE (10) ---
  {
    nume: "El Focacciaro",
    tip: "buget",
    desc: "Brutărie istorică perfectă pentru focaccia barese caldă și panzerotti zemoase.",
    pret: "1.50€ - 5€",
    lat: 41.1215,
    lng: 16.8722,
    img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500",
    maps: "https://maps.google.com/?cid=1076965654405123829"
  },
  {
    nume: "Mastro Ciccio",
    tip: "buget",
    desc: "Fast-food gourmet pe Corso Vittorio Emanuele. Celebru pentru panino col polpo (panini cu caracatiță).",
    pret: "5€ - 10€",
    lat: 41.1235,
    lng: 16.8685,
    img: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=500",
    maps: "https://maps.google.com/?cid=11435944602913728474"
  },
  {
    nume: "Pizzeria di Cosimo",
    tip: "buget",
    desc: "Terasă în celebra piațetă Largo Albicocca. Panzerotti uriașe prăjite pe loc și atmosferă locală.",
    pret: "3€ - 8€",
    lat: 41.1285,
    lng: 16.8680,
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
    maps: "https://maps.google.com/?cid=15147176743227858211"
  },
  {
    nume: "Panificio Fiore",
    tip: "buget",
    desc: "Brutărie veche din secolul XVI în Bari Vecchia. Focaccia tradițională legendară.",
    pret: "1.50€ - 3€",
    lat: 41.1292,
    lng: 16.8698,
    img: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=500",
    maps: "https://maps.google.com/?cid=8730580042461626166"
  },
  {
    nume: "Orecchietteria San Nicola",
    tip: "buget",
    desc: "Paste tradiționale orecchiette făcute în casă, chiar lângă Bazilica San Nicola.",
    pret: "7€ - 10€",
    lat: 41.1301,
    lng: 16.8703,
    img: "https://images.unsplash.com/photo-1621996346565-e3d5d6281286?w=500",
    maps: "https://maps.google.com/?cid=6518812124108428005"
  },
  {
    nume: "Pizzeria L'Antica Da Michele",
    tip: "buget",
    desc: "Pizza napoletană autentică și ieftină pe terasa de pe Corso Vittorio Emanuele.",
    pret: "5€ - 9€",
    lat: 41.1232,
    lng: 16.8660,
    img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500",
    maps: "https://maps.google.com/?cid=3587297516294863264"
  },
  {
    nume: "La Baresana",
    tip: "buget",
    desc: "Trattorie tradițională cu mese afară în zona pietonală. Meniu bogat de paste și pizza.",
    pret: "8€ - 15€",
    lat: 41.1248,
    lng: 16.8705,
    img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500",
    maps: "https://maps.google.com/?cid=1894336030951001287"
  },
  {
    nume: "In Alto Vineria",
    tip: "buget",
    desc: "Bar/vinerie în Piazza Mercantile. Excelent pentru un aperitivo ieftin cu spritz și platouri.",
    pret: "6€ - 12€",
    lat: 41.1278,
    lng: 16.8718,
    img: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=500",
    maps: "https://maps.google.com/?cid=14257614074155245541"
  },
  {
    nume: "Maria delle Sgagliozze",
    tip: "buget",
    desc: "Mămăligă prăjită (sgagliozze) fierbinte direct pe străduțe în centrul vechi.",
    pret: "1€ - 3€",
    lat: 41.1281,
    lng: 16.8689,
    img: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=500",
    maps: "https://maps.google.com/?cid=15247475228483202944"
  },
  {
    nume: "Fisherman's Market (Molo San Nicola)",
    tip: "buget",
    desc: "Experiență autentică pe dig: fructe de mare crude proaspete și o bere Peroni la marginea mării.",
    pret: "5€ - 10€",
    lat: 41.1255,
    lng: 16.8745,
    img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=500",
    maps: "https://maps.google.com/?cid=17676819969535056691"
  },

  // --- FANCY (3) ---
  {
    nume: "Rooftop Terrazza delle Nazioni",
    tip: "fancy",
    desc: "Terasă exclusivistă pe acoperiș cu piscină și vedere panoramică asupra Mării Adriatice.",
    pret: "25€ - 60€",
    lat: 41.1198,
    lng: 16.8782,
    img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500",
    maps: "https://maps.google.com/?cid=7347531188727868365"
  },
  {
    nume: "La Bul",
    tip: "fancy",
    desc: "Bistrou elegant cu o grădină interioară secretă. Bucătărie gourmet contemporană.",
    pret: "30€ - 70€",
    lat: 41.1165,
    lng: 16.8681,
    img: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=500",
    maps: "https://maps.google.com/?cid=14167696288681920979"
  },
  {
    nume: "Al Pescatore",
    tip: "fancy",
    desc: "Restaurant istoric rafinat de pește și fructe de mare, situat lângă Castelul Svevo.",
    pret: "35€ - 80€",
    lat: 41.1289,
    lng: 16.8652,
    img: "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=500",
    maps: "https://maps.google.com/?cid=12799434018881981319"
  }
];

// 1. Inițializare Hartă pe centrul orașului Bari
const map = L.map('map').setView([41.1240, 16.8700], 15);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// 2. Elementele din DOM pentru Panoul Lateral
const panel = document.getElementById('details-panel');
const imgEl = document.getElementById('terrace-img');
const nameEl = document.getElementById('terrace-name');
const descEl = document.getElementById('terrace-desc');
const priceEl = document.getElementById('terrace-price');
const linkEl = document.getElementById('terrace-link');
const badgeEl = document.getElementById('terrace-badge');
const closeBtn = document.getElementById('close-btn');

// 3. Adăugare Cercuri Roșii (Marker-e) pe Hartă
terase.forEach(place => {
  // Stilul cercului roșu solicitat
  const circleMarker = L.circleMarker([place.lat, place.lng], {
    color: '#e63946',
    fillColor: '#e63946',
    fillOpacity: 0.8,
    radius: place.tip === 'fancy' ? 10 : 8 // Mărim puțin cercul dacă e fancy
  }).addTo(map);

  // Eveniment de Click pe cercul roșu
  circleMarker.on('click', () => {
    imgEl.src = place.img;
    nameEl.textContent = place.nume;
    descEl.textContent = place.desc;
    priceEl.textContent = place.pret;
    linkEl.href = place.maps;

    if (place.tip === 'fancy') {
      badgeEl.textContent = "✨ Fancy";
      badgeEl.classList.add('fancy');
    } else {
      badgeEl.textContent = "🟢 Accesibil";
      badgeEl.classList.remove('fancy');
    }

    panel.classList.remove('hidden');
    map.panTo([place.lat, place.lng]);
  });
});

// Închidere Panou
closeBtn.addEventListener('click', () => {
  panel.classList.add('hidden');
});

setTimeout(() => { map.invalidateSize(); }, 200);