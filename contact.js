/* =====================================================
   AMODDOU FAMILY — contact.js
   ===================================================== */

function handleForm(e) {
  e.preventDefault();
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  const btn     = form.querySelector('button[type=submit]');
  btn.textContent = 'Envoi en cours...';
  btn.disabled = true;
  setTimeout(() => {
    form.style.display    = 'none';
    success.style.display = 'block';
  }, 1200);
}
