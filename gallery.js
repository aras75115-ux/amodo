/* =====================================================
   AMODDOU FAMILY — gallery.js
   ===================================================== */

const GALLERY_ITEMS = [
  { cat: 'hiking',     emoji: '🥾', label: 'Randonnée Atlas',       bg: 'linear-gradient(135deg,#1a3326,#2d5a40)', h: 220 },
  { cat: 'trekking',   emoji: '🏕️', label: 'Bivouac en montagne',   bg: 'linear-gradient(135deg,#0f1f2e,#1a3d4f)', h: 280 },
  { cat: 'activities', emoji: '🧗', label: 'Via Ferrata',            bg: 'linear-gradient(135deg,#1a1526,#2d1a4a)', h: 200 },
  { cat: 'citytours',  emoji: '🕌', label: 'Médina de Fès',          bg: 'linear-gradient(135deg,#2a1a0f,#4a2d0a)', h: 260 },
  { cat: 'hiking',     emoji: '⛰️', label: 'Sommet Toubkal',         bg: 'linear-gradient(135deg,#132010,#245038)', h: 240 },
  { cat: 'trekking',   emoji: '🌄', label: 'Lever de soleil',        bg: 'linear-gradient(135deg,#2a1a08,#4a3010)', h: 200 },
  { cat: 'activities', emoji: '🏊', label: 'Canyoning',              bg: 'linear-gradient(135deg,#08182a,#10305a)', h: 260 },
  { cat: 'citytours',  emoji: '🏰', label: 'Kasbah Aït Benhaddou',  bg: 'linear-gradient(135deg,#1e1408,#3a2a10)', h: 220 },
  { cat: 'hiking',     emoji: '🌿', label: 'Forêt de cèdres',        bg: 'linear-gradient(135deg,#0a1a10,#1a4020)', h: 300 },
  { cat: 'trekking',   emoji: '🐪', label: 'Désert de l\'Erg',       bg: 'linear-gradient(135deg,#2a1800,#5a3800)', h: 240 },
  { cat: 'activities', emoji: '🚵', label: 'VTT en montagne',        bg: 'linear-gradient(135deg,#1a1010,#3a2020)', h: 200 },
  { cat: 'citytours',  emoji: '🛍️', label: 'Souk de Marrakech',      bg: 'linear-gradient(135deg,#1a0808,#4a1a0a)', h: 260 },
  { cat: 'hiking',     emoji: '🦅', label: 'Vallée de l\'Ourika',    bg: 'linear-gradient(135deg,#0e1a18,#1e3a30)', h: 220 },
  { cat: 'trekking',   emoji: '🏔️', label: 'Circuit M\'Goun',        bg: 'linear-gradient(135deg,#0a1218,#1a2a3a)', h: 280 },
  { cat: 'activities', emoji: '🧘', label: 'Yoga en montagne',       bg: 'linear-gradient(135deg,#181820,#2a2a40)', h: 240 },
  { cat: 'citytours',  emoji: '🎨', label: 'Art de la mosaïque',     bg: 'linear-gradient(135deg,#1a1010,#401a0a)', h: 200 },
  { cat: 'hiking',     emoji: '🌊', label: 'Gorges du Todra',        bg: 'linear-gradient(135deg,#081018,#1a2840)', h: 260 },
  { cat: 'trekking',   emoji: '🌟', label: 'Nuit sous les étoiles',  bg: 'linear-gradient(135deg,#050510,#101030)', h: 220 },
];

let currentFilter = 'all';
let currentIndex  = 0;
let filtered      = [...GALLERY_ITEMS];

function renderGallery(filter) {
  filtered = filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter(i => i.cat === filter);
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;
  grid.innerHTML = filtered.map((item, idx) => `
    <div class="gallery-item" data-index="${idx}" onclick="openLightbox(${idx})">
      <div class="gi-visual" style="background:${item.bg};height:${item.h}px">
        <span style="font-size:3.5rem">${item.emoji}</span>
      </div>
      <div class="gi-overlay"><span>🔍</span></div>
    </div>
  `).join('');
}

function openLightbox(idx) {
  currentIndex = idx;
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lb.style.display = 'flex';
  renderLightboxContent();
  document.body.style.overflow = 'hidden';
}

function renderLightboxContent() {
  const item = filtered[currentIndex];
  const content = document.getElementById('lb-content');
  if (!content || !item) return;
  content.innerHTML = `
    <div style="background:${item.bg};height:400px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:32px">
      <span style="font-size:5rem">${item.emoji}</span>
      <p style="color:white;font-family:'Playfair Display',serif;font-size:1.4rem;font-weight:700;text-align:center">${item.label}</p>
      <span style="background:rgba(255,255,255,.15);color:rgba(255,255,255,.8);font-size:.75rem;font-weight:600;padding:4px 12px;border-radius:99px;letter-spacing:.08em;text-transform:uppercase">${item.cat}</span>
    </div>
  `;
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (lb) lb.style.display = 'none';
  document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', () => {
  renderGallery('all');

  // filters
  document.querySelectorAll('.gf-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.gf-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderGallery(currentFilter);
    });
  });

  // lightbox controls
  const lbClose = document.getElementById('lb-close');
  const lbPrev  = document.getElementById('lb-prev');
  const lbNext  = document.getElementById('lb-next');
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev)  lbPrev.addEventListener('click',  () => { currentIndex = (currentIndex - 1 + filtered.length) % filtered.length; renderLightboxContent(); });
  if (lbNext)  lbNext.addEventListener('click',  () => { currentIndex = (currentIndex + 1) % filtered.length; renderLightboxContent(); });

  // keyboard
  document.addEventListener('keydown', e => {
    const lb = document.getElementById('lightbox');
    if (!lb || lb.style.display === 'none') return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft')  { currentIndex = (currentIndex - 1 + filtered.length) % filtered.length; renderLightboxContent(); }
    if (e.key === 'ArrowRight') { currentIndex = (currentIndex + 1) % filtered.length; renderLightboxContent(); }
  });
});
