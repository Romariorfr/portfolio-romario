// Menu responsivo: abre no celular e fecha após a escolha de uma seção.
const menuButton = document.querySelector('#menuButton');
const navLinks = document.querySelector('#navLinks');
menuButton.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? '✕' : '☰';
});
document.querySelectorAll('.nav-links a').forEach((link) => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = '☰';
}));

// Tema claro/escuro: a escolha fica salva no navegador.
const themeButton = document.querySelector('#themeButton');
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'dark') document.body.classList.add('dark');
function updateThemeIcon() { themeButton.textContent = document.body.classList.contains('dark') ? '☀' : '☾'; }
updateThemeIcon();
themeButton.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('portfolio-theme', document.body.classList.contains('dark') ? 'dark' : 'light');
  updateThemeIcon();
});

// Destaca no menu a seção visível e revela os elementos durante a rolagem.
const sections = document.querySelectorAll('main section[id]');
const links = document.querySelectorAll('.nav-links a');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) links.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-35% 0px -55%' });
sections.forEach((section) => observer.observe(section));
const revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item));

// Validação obrigatória e simulação do envio do formulário.
const form = document.querySelector('#contactForm');
const formStatus = document.querySelector('#formStatus');
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function setError(id, message) {
  const input = document.querySelector(`#${id}`);
  document.querySelector(`#${id}Error`).textContent = message;
  input.classList.toggle('invalid', Boolean(message));
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  setError('name', name.length < 3 ? 'Informe um nome com pelo menos 3 caracteres.' : '');
  setError('email', !emailPattern.test(email) ? 'Informe um e-mail válido.' : '');
  setError('message', message.length < 10 ? 'Escreva uma mensagem com pelo menos 10 caracteres.' : '');
  if (name.length >= 3 && emailPattern.test(email) && message.length >= 10) {
    form.reset();
    formStatus.textContent = 'Mensagem enviada com sucesso! (Simulação)';
    setTimeout(() => { formStatus.textContent = ''; }, 5000);
  } else formStatus.textContent = '';
});
document.querySelector('#currentYear').textContent = new Date().getFullYear();
