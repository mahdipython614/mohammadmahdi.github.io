const header = document.querySelector('[data-header]');
const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelectorAll('.site-nav a');
const form = document.querySelector('[data-contact-form]');

document.querySelector('[data-year]').textContent = new Date().getFullYear();

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

menuButton.addEventListener('click', () => {
  const open = header.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

navLinks.forEach((link) => link.addEventListener('click', () => {
  header.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = data.get('name').trim();
  const service = data.get('service');
  const message = data.get('message').trim();
  const subject = `Collaboration inquiry — ${service}`;
  const body = [
    `Hi Mohammad Mahdi,`,
    '',
    `I'm ${name}. I'd like to discuss: ${service}.`,
    '',
    message,
    '',
    'Best regards,'
  ].join('\n');
  window.location.href = `mailto:mohammodmahdi614@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
