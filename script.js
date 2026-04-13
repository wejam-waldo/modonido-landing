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

// Countdown (24h cycling)
(function(){
  const h = document.getElementById('h');
  const m = document.getElementById('m');
  const s = document.getElementById('s');
  if (!h) return;
  function tick(){
    const now = new Date();
    const end = new Date(now);
    end.setHours(23,59,59,999);
    let diff = Math.max(0, end - now);
    const hh = Math.floor(diff / 3_600_000); diff -= hh*3_600_000;
    const mm = Math.floor(diff / 60_000);    diff -= mm*60_000;
    const ss = Math.floor(diff / 1000);
    h.textContent = String(hh).padStart(2,'0');
    m.textContent = String(mm).padStart(2,'0');
    s.textContent = String(ss).padStart(2,'0');
  }
  tick();
  setInterval(tick, 1000);
})();

// Form submission (local — replace with real endpoint later)
const form = document.getElementById('orderForm');
const success = document.getElementById('orderSuccess');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const data = Object.fromEntries(new FormData(form).entries());
    console.log('[Modonido] Pedido recibido:', data);
    // TODO: enviar a backend / email / WhatsApp cuando esté disponible
    form.hidden = true;
    success.hidden = false;
    success.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}
