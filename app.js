export function validateDemoFields({ name = '', email = '', thema = '', nachricht = '' }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = 'Bitte gib deinen Namen ein (mindestens 2 Zeichen).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Bitte gib eine gültige E-Mail-Adresse ein.';
  if (!thema.trim()) errors.thema = 'Bitte wähle ein Thema aus.';
  if (nachricht.trim().length < 10) errors.nachricht = 'Deine Nachricht sollte mindestens 10 Zeichen lang sein.';
  return errors;
}

function initializeNavigation() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    nav.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });
  document.addEventListener('click', (event) => {
    if (!nav.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
  });
}

function initializeContactForm() {
  const form = document.querySelector('#kontaktformular');
  const status = document.querySelector('#form-status');
  if (!form || !status) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form).entries());
    const errors = validateDemoFields(values);
    if (Object.keys(errors).length) {
      status.textContent = Object.values(errors)[0];
      form.querySelector(`[name="${Object.keys(errors)[0]}"]`)?.focus();
      return;
    }
    status.textContent = 'Danke fürs Ausprobieren! Das war eine lokale Demo – deine Nachricht wurde nicht versendet.';
    form.reset();
  });
}

if (typeof document !== 'undefined') {
  initializeNavigation();
  initializeContactForm();
}
