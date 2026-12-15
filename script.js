// Форма заявки: надсилання на email через FormSubmit (без ключа)
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/brokerdata2022@gmail.com';
document.getElementById('lead').addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.target;
  const status = document.getElementById('status');
  const button = form.querySelector('button');
  button.disabled = true;
  status.textContent = 'Надсилаємо…';
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form)
    });
    const data = await res.json();
    if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || res.status);
    form.reset();
    status.textContent = 'Дякуємо! Заявку отримано, ми зв’яжемося з вами.';
  } catch {
    status.textContent = 'Не вдалося надіслати. Зателефонуйте нам: +38 (096) 751-36-49.';
  }
  button.disabled = false;
});

// Поява блоків під час прокручування
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); }
}), { threshold: 0.1 });
document.querySelectorAll('.card, .steps li, details').forEach(el => { el.classList.add('reveal'); io.observe(el); });

// Підсвічування картки під курсором
document.querySelectorAll('.card').forEach(c => c.addEventListener('pointermove', e => {
  const r = c.getBoundingClientRect();
  c.style.setProperty('--x', `${e.clientX - r.left}px`);
  c.style.setProperty('--y', `${e.clientY - r.top}px`);
}));
