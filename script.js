
const cazareLat = 41.1240908;
const cazareLng = 16.8617944;

const terase = [
  // --- IEFTINE (10) ---
  { nume: "El Focacciaro", tip: "buget", desc: "Brutărie istorică perfectă pentru focaccia barese caldă și panzerotti.", pret: "1.50€ - 5€", lat: 41.1232553, lng: 16.8752807, img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500", maps: "https://maps.google.com/?cid=1076965654405123829" },
  { nume: "Mastro Ciccio", tip: "buget", desc: "Fast-food gourmet pe Corso Vittorio Emanuele. Celebru pentru panino col polpo.", pret: "5€ - 10€", lat: 41.1263034, lng: 16.8711496, img: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=500", maps: "https://maps.google.com/?cid=11435944602913728474" },
  { nume: "Pizzeria di Cosimo", tip: "buget", desc: "Terasă în Largo Albicocca. Panzerotti uriașe prăjite pe loc.", pret: "3€ - 8€", lat: 41.1276121, lng: 16.8679013, img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500", maps: "https://maps.google.com/?cid=15147176743227858211" },
  { nume: "Panificio Fiore", tip: "buget", desc: "Brutărie veche din secolul XVI în Bari Vecchia. Focaccia tradițională.", pret: "1.50€ - 3€", lat: 41.1298054, lng: 16.8707824, img: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=500", maps: "https://maps.google.com/?cid=8730580042461626166" },
  { nume: "Orecchietteria San Nicola", tip: "buget", desc: "Paste orecchiette făcute în casă, lângă Bazilica San Nicola.", pret: "7€ - 10€", lat: 41.1305974, lng: 16.8694453, img: "https://images.unsplash.com/photo-1621996346565-e3d5d6281286?w=500", maps: "https://maps.google.com/?cid=6518812124108428005" },
  { nume: "Pizzeria L'Antica Da Michele", tip: "buget", desc: "Pizza napoletană autentică și ieftină pe Corso Vittorio Emanuele.", pret: "5€ - 9€", lat: 41.1263704, lng: 16.8692502, img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500", maps: "https://maps.google.com/?cid=3587297516294863264" },
  { nume: "La Baresana", tip: "buget", desc: "Trattorie tradițională în zona pietonală. Meniu variat de paste și pizza.", pret: "8€ - 15€", lat: 41.1257137, lng: 16.8679539, img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500", maps: "https://maps.google.com/?cid=1894336030951001287" },
  { nume: "In Alto Vineria", tip: "buget", desc: "Vinerie în Piazza Mercantile. Excelent pentru un aperitivo ieftin cu spritz.", pret: "6€ - 12€", lat: 41.1278, lng: 16.8718, img: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=500", maps: "https://maps.google.com/?cid=14257614074155245541" },
  { nume: "Maria delle Sgagliozze", tip: "buget", desc: "Sgagliozze (mămăligă prăjită) fierbinte direct pe străduțe.", pret: "1€ - 3€", lat: 41.1281, lng: 16.8689, img: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=500", maps: "https://maps.google.com/?cid=15247475228483202944" },
  { nume: "Fisherman's Market (Molo San Nicola)", tip: "buget", desc: "Fructe de mare crude proaspete și bere Peroni direct pe dig.", pret: "5€ - 10€", lat: 41.1255, lng: 16.8745, img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=500", maps: "https://maps.google.com/?cid=17676819969535056691" },

  // --- FANCY (3) ---
  { nume: "DROP - Restaurant & Premium mixology", tip: "fancy", desc: "Locație sofisticată cu design modern, specializată în mixologie premium și preparate culinare rafinate, ideală pentru o seară elegantă în oraș.", pret: "25€ - 60€", lat: 41.1263371, lng: 16.8697008, img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500", maps: "https://maps.google.com/?cid=7347531188727868365" },
  { nume: "Eddycola Ristorante", tip: "fancy", desc: "Restaurant elegant care îmbină tradiția culinară locală cu o abordare contemporană, oferind preparate delicioase într-o atmosferă primitoare și stilată.", pret: "30€ - 70€", lat: 41.1263461, lng: 16.8685815, img: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=500", maps: "https://maps.google.com/?cid=14167696288681920979" },
  { nume: "Casa Tiberino 1888 Cucina", tip: "fancy", desc: "Restaurant cu istorie și tradiție culinară, situat central, unde poți savura rețete autentice reinterpretate într-un cadru elegant și intim.", pret: "35€ - 80€", lat: 41.1280474, lng: 16.8711638, img: "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=500", maps: "https://maps.google.com/?cid=12799434018881981319" }
];

const map = L.map('map').setView([cazareLat, cazareLng], 15);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

const homeIcon = L.divIcon({
  html: '<div style="font-size: 26px; line-height: 1; text-shadow: 0 2px 5px rgba(0,0,0,0.3);">🏠</div>',
  className: 'custom-home-icon',
  iconSize: [30, 30],
  iconAnchor: [15, 15]
});

const cazareMarker = L.marker([cazareLat, cazareLng], { icon: homeIcon }).addTo(map);
cazareMarker.bindPopup("<b>🏠 Cazarea Noastră</b><br>Via Abate Giacinto Gimma");

const panel = document.getElementById('details-panel');
const imgEl = document.getElementById('terrace-img');
const nameEl = document.getElementById('terrace-name');
const descEl = document.getElementById('terrace-desc');
const priceEl = document.getElementById('terrace-price');
const linkEl = document.getElementById('terrace-link');
const badgeEl = document.getElementById('terrace-badge');
const closeBtn = document.getElementById('close-btn');

terase.forEach(place => {
  const isFancy = place.tip === 'fancy';
  const color = isFancy ? '#e63946' : '#2a9d8f';

  const circleMarker = L.circleMarker([place.lat, place.lng], {
    color: color,
    fillColor: color,
    fillOpacity: 0.85,
    radius: isFancy ? 10 : 8
  }).addTo(map);

  circleMarker.on('click', () => {
    imgEl.src = place.img;
    nameEl.textContent = place.nume;
    descEl.textContent = place.desc;
    priceEl.textContent = place.pret;
    linkEl.href = place.maps;

    if (isFancy) {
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

closeBtn.addEventListener('click', () => panel.classList.add('hidden'));

const btnTerase = document.getElementById('btn-terase');
const btnTraseu = document.getElementById('btn-traseu');
const mapContainer = document.querySelector('.container');
const itinerarySection = document.getElementById('itinerary-section');

btnTerase.addEventListener('click', () => {
  btnTerase.classList.add('active');
  btnTraseu.classList.remove('active');
  mapContainer.classList.remove('hidden-section');
  itinerarySection.classList.add('hidden-section');
  setTimeout(() => map.invalidateSize(), 100);
});

btnTraseu.addEventListener('click', () => {
  btnTraseu.classList.add('active');
  btnTerase.classList.remove('active');
  mapContainer.classList.add('hidden-section');
  itinerarySection.classList.remove('hidden-section');
});

setTimeout(() => { map.invalidateSize(); }, 200);