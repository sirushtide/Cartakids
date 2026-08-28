const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

// Use the supplied Carta Gifts artwork instead of the temporary placeholder.
// This keeps the static site build-free and works on both GitHub Pages and Vercel.
document.querySelectorAll('img[alt="Carta Gifts"]').forEach(img => {
  img.src = 'carta-logo-traced.svg';
});

const nameInput = $('#nameInput');
const previewName = $('#previewName');
const miniName = $('#miniName');
const heroName = $('#heroName');
const uploadedLogo = $('#uploadedLogo');
const scene = $('#productScene');

function setName(value){
  const name = value.trim() || 'Your name';
  if (previewName) previewName.textContent = name;
  if (miniName) miniName.textContent = name;
  if (heroName) heroName.textContent = name;
  const collectionName = $('#collectionName');
  if (collectionName) collectionName.textContent = name;
}

if (nameInput) nameInput.addEventListener('input', (e) => {
  setName(e.target.value);
  if (scene) {
    scene.classList.remove('pulse-preview');
    void scene.offsetWidth;
    scene.classList.add('pulse-preview');
  }
});

const logoInput = $('#logoInput');
if (logoInput) logoInput.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) {
    alert('Please choose a logo smaller than 5MB.');
    return;
  }
  const url = URL.createObjectURL(file);
  if (uploadedLogo) {
    uploadedLogo.src = url;
    uploadedLogo.style.display = 'block';
  }
});

$$('.pill').forEach(btn => btn.addEventListener('click', () => {
  $$('.pill').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const finish = btn.dataset.finish;
  const colors = { Ivory:'#f9f3e8', Sage:'#dce3d5', Terracotta:'#e8c2ab' };
  document.documentElement.style.setProperty('--box-finish', colors[finish]);
  const body = $('.box-body');
  if (body) body.style.background = colors[finish];
  if (scene) scene.style.background = colors[finish];
}));

const orderBtn = $('#orderBtn');
if (orderBtn) orderBtn.addEventListener('click', () => {
  const toast = $('#toast');
  if (!toast) return;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
});

const observer = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: .12 }) : null;

$$('.reveal').forEach(el => observer ? observer.observe(el) : el.classList.add('visible'));

// Slow typing loop in the hero/editor demo.
const demoNames = ['Sirushti', 'Arjun', 'Maya', 'Priya'];
let demoIndex = 0;
let demoTimer;
function typeDemo(){
  if (!nameInput || document.activeElement === nameInput) return;
  const target = demoNames[demoIndex % demoNames.length];
  let i = 0;
  clearInterval(demoTimer);
  demoTimer = setInterval(() => {
    nameInput.value = target.slice(0, i++);
    setName(nameInput.value);
    if (i > target.length) {
      clearInterval(demoTimer);
      setTimeout(() => {
        let j = target.length;
        demoTimer = setInterval(() => {
          nameInput.value = target.slice(0, j--);
          setName(nameInput.value);
          if (j < 0) {
            clearInterval(demoTimer);
            demoIndex++;
            setTimeout(typeDemo, 700);
          }
        }, 65);
      }, 1700);
    }
  }, 105);
}
setTimeout(typeDemo, 1800);

const glow = $('.cursor-glow');
if (glow) window.addEventListener('pointermove', e => {
  glow.style.transform = `translate(${e.clientX - 90}px, ${e.clientY - 90}px)`;
});
