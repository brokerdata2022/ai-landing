// Форма заявки: надсилання на email через Web3Forms
document.getElementById('lead').addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.target;
  const status = document.getElementById('status');
  const button = form.querySelector('button');
  const data = new FormData(form);
  if (data.get('access_key') === 'YOUR_ACCESS_KEY') {
    status.textContent = 'Форма ще не налаштована. Будь ласка, зателефонуйте нам.';
    return;
  }
  button.disabled = true;
  status.textContent = 'Надсилаємо…';
  try {
    const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
    if (!res.ok) throw new Error(res.status);
    form.reset();
    status.textContent = 'Дякуємо! Заявку отримано.';
  } catch {
    status.textContent = 'Не вдалося надіслати. Спробуйте ще раз або зателефонуйте.';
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
