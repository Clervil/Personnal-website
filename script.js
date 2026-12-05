// --- Mode clair / sombre (mémorisé) ---
const toggle = document.getElementById('theme-toggle');

function applyTheme(light) {
  document.body.classList.toggle('light-mode', light);
  toggle.textContent = light ? '🌙' : '☀️';
}

applyTheme(localStorage.getItem('theme') === 'light');

toggle.addEventListener('click', () => {
  const light = !document.body.classList.contains('light-mode');
  applyTheme(light);
  localStorage.setItem('theme', light ? 'light' : 'dark');
});

// --- Effet machine à écrire ---
const phrases = ['Développeur web en apprentissage', 'Passionné de Git et GitHub', 'Je construis mon premier site'];
const typed = document.getElementById('typed');
let p = 0, c = 0, deleting = false;

function type() {
  const word = phrases[p];
  typed.textContent = word.slice(0, c);
  if (!deleting && c < word.length) c++;
  else if (!deleting) { deleting = true; return setTimeout(type, 1500); }
  else if (c > 0) c--;
  else { deleting = false; p = (p + 1) % phrases.length; }
  setTimeout(type, deleting ? 40 : 80);
}
type();


// --- Apparition au défilement ---
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// --- Année dans le pied de page ---
document.getElementById('year').textContent = new Date().getFullYear();