// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Product pre-select from CTA buttons
document.querySelectorAll('[data-product]').forEach(btn => {
  btn.addEventListener('click', () => {
    const val = btn.getAttribute('data-product');
    const select = document.getElementById('producto');
    if (select) {
      for (const opt of select.options) {
        if (opt.value === val) { select.value = val; break; }
      }
    }
  });
});

// Form submission (local — replace with real endpoint later)
const form = document.getElementById('orderForm');
const success = document.getElementById('orderSuccess');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const data = Object.fromEntries(new FormData(form).entries());
    console.log('[Modonido] Pedido recibido:', data);
    form.hidden = true;
    success.hidden = false;
    success.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}
