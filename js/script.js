const nav = document.querySelector('.nav');
const navHeader = nav.closest('.header-inner');
const toggle = navHeader.querySelector('.nav-toggle');
const menu = document.getElementById('primary-menu');
const navLinks = [...menu.querySelectorAll('a[href^="#"]')];
const sections = navLinks.map((link) => document.querySelector(link.hash));
const backToTop = document.getElementById('backToTop');
const header = document.querySelector('.site-header');

navHeader.classList.add('enhanced');

function setMenuOpen(open) {
  navHeader.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}

toggle.addEventListener('click', () => setMenuOpen(!navHeader.classList.contains('open')));
menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenuOpen(false);
});
document.addEventListener('click', (event) => {
  if (!nav.contains(event.target) && !toggle.contains(event.target)) setMenuOpen(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navHeader.classList.contains('open')) {
    setMenuOpen(false);
    toggle.focus();
  }
});

function updateNavigation() {
  const offset = header.offsetHeight + 40;
  const current = sections.findLast((section) => section.getBoundingClientRect().top <= offset) || sections[0];
  navLinks.forEach((link) => {
    if (link.hash === '#' + current.id) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
  backToTop.hidden = window.scrollY < 320;
}

window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
backToTop.addEventListener('click', () => {
  header.querySelector('.brand').focus({ preventScroll: true });
  window.scrollTo({ top: 0 });
});
updateNavigation();

document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('contact-form');
const submit = form.querySelector('button[type="submit"]');
const formStatus = document.getElementById('formStatus');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (submit.disabled) return;

  submit.disabled = true;
  formStatus.textContent = '';
  try {
    const response = await fetch(form.action, {
      method: form.method,
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });

    if (!response.ok) throw new Error('Form submission failed');

    formStatus.textContent = '✅ Message sent successfully! I’ll get back to you soon.';
    form.reset();
  } catch {
    formStatus.textContent = '❌ Something went wrong. Please try again later.';
  } finally {
    submit.disabled = false;
  }
});
