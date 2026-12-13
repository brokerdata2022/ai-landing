// Тимчасова форма: відкриває лист у поштовій програмі відвідувача
document.getElementById('lead').addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const body = `Ім'я: ${d.get('name')}\nКонтакт: ${d.get('contact')}\nЗадача: ${d.get('task')}`;
  location.href = `mailto:hello@example.com?subject=${encodeURIComponent('Заявка з сайту')}&body=${encodeURIComponent(body)}`;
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
