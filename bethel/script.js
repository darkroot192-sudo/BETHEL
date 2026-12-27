// Escribe aquí el número de la iglesia: 52 + 10 dígitos
const WHATSAPP = '';

const header = document.getElementById('header');
const menu = document.getElementById('menu');
const menuBtn = document.getElementById('menuBtn');

window.addEventListener('scroll', () => {
  header.classList.toggle('solid', window.scrollY > 50);
});

menuBtn.addEventListener('click', () => {
  const abierto = menu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', abierto);
  header.classList.add('solid');
});
menu.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => menu.classList.remove('open'))
);

// Animación al hacer scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Galería ampliada
const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('img');
document.querySelectorAll('.gallery img').forEach(img => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.hidden = false;
  });
});
lightbox.addEventListener('click', e => {
  if (e.target !== lightboxImg) lightbox.hidden = true;
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') lightbox.hidden = true;
});

// Formulario a WhatsApp
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  if (!WHATSAPP) {
    alert('Por ahora escríbenos por nuestra página de Facebook.');
    return;
  }
  const nombre = document.getElementById('nombre').value;
  const mensaje = document.getElementById('mensaje').value;
  const texto = encodeURIComponent(`Hola, soy ${nombre}. ${mensaje}`);
  window.open(`https://wa.me/${WHATSAPP}?text=${texto}`, '_blank');
});

document.getElementById('year').textContent = new Date().getFullYear();