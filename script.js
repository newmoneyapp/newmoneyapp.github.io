// Year in footer
document.getElementById('y').textContent = new Date().getFullYear();

// Mobile nav toggle
const toggle = document.querySelector('.nav__toggle');
const navLinks = document.querySelector('.nav__links');
if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('nav__open');
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('nav__open'));
  });
}

// Sticky header shadow on scroll
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 10
    ? '0 4px 32px rgba(13,117,255,0.12)'
    : 'none';
});

// Web3Forms — demo request
const demoForm = document.getElementById('demoForm');
if (demoForm) {
  demoForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    const btn     = document.getElementById('submitBtn');
    const success = document.getElementById('formSuccess');
    const error   = document.getElementById('formError');

    // Reset messages
    success.style.display = 'none';
    error.style.display   = 'none';

    // Loading state
    btn.disabled    = true;
    btn.textContent = 'Enviando...';

    try {
      const res  = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: new FormData(demoForm),
      });
      const data = await res.json();

      if (data.success) {
        success.style.display = 'block';
        demoForm.reset();
        // Redirect after 2s
        setTimeout(() => {
          window.location.href = 'https://www.sistemacambios.cl/contactoventas';
        }, 2000);
      } else {
        throw new Error(data.message || 'Error desconocido');
      }
    } catch (err) {
      console.error(err);
      error.style.display = 'block';
    } finally {
      btn.disabled    = false;
      btn.innerHTML   = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg> Enviar solicitud';
    }
  });
}
