const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? '×' : '☰';
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('enquiryForm').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = data.get('name').trim();
  const phone = data.get('phone').trim();
  const program = data.get('program');
  const message = data.get('message').trim();
  const text = `Hello Apex Institute, I would like to enquire about admission.\nName: ${name}\nPhone: ${phone}\nProgram: ${program}\nMessage: ${message || 'Please share more information.'}`;
  document.querySelector('.form-status').textContent = 'Opening WhatsApp to send your enquiry…';
  window.open(`https://wa.me/919893926205?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
});
