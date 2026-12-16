const booking = document.querySelector('#booking');
const form = document.querySelector('#booking-form');
const detail = document.querySelector('#service-detail');
const confirmation = document.querySelector('#confirmation');
const services = {
  'Hair studio': {
    description: 'Personalized hair care and styling for a look that feels like you.',
    items: ['Haircut and finish', 'Hair colour consultation', 'Blow-dry and styling']
  },
  'Skin care': {
    description: 'A selection of beauty treatments focused on a fresh, cared-for complexion.',
    items: ['Refreshing facial', 'Hydrating facial', 'Skin care consultation']
  },
  'Spa rituals': {
    description: 'Make time to slow down with restorative spa treatments.',
    items: ['Relaxation massage', 'Body relaxation ritual', 'Foot care ritual']
  }
};
let selectedService = '';
function openBooking(service = '') {
  form.reset();
  confirmation.hidden = true;
  form.elements.service.value = service;
  const now = new Date();
  form.elements.date.min = [now.getFullYear(), String(now.getMonth()+1).padStart(2,'0'), String(now.getDate()).padStart(2,'0')].join('-');
  booking.showModal();
}
document.querySelectorAll('[data-book]').forEach(button => button.addEventListener('click', () => openBooking()));
document.querySelectorAll('[data-service]').forEach(button => button.addEventListener('click', () => {
  selectedService = button.dataset.service;
  const service = services[selectedService];
  document.querySelector('#detail-title').textContent = selectedService;
  document.querySelector('#detail-description').textContent = service.description;
  const list = document.querySelector('#detail-list');
  list.replaceChildren(...service.items.map(item => {
    const li = document.createElement('li');
    li.textContent = item;
    return li;
  }));
  detail.showModal();
}));
document.querySelector('#detail-book').addEventListener('click', () => {
  detail.close();
  openBooking(selectedService);
});
document.querySelectorAll('.close').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));
document.querySelectorAll('dialog').forEach(dialog => dialog.addEventListener('click', event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }
}));
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  try {
    const saved = JSON.parse(localStorage.getItem('nien-demo-bookings') || '[]');
    saved.push({ ...data, created: new Date().toISOString() });
    localStorage.setItem('nien-demo-bookings', JSON.stringify(saved));
    confirmation.textContent = 'Demo booking saved on this device. No appointment has been sent to the salon.';
  } catch {
    confirmation.textContent = 'Unable to save on this device. Please check browser storage settings.';
  }
  confirmation.hidden = false;
});
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open navigation');
  nav.querySelectorAll('a').forEach(a => a.classList.toggle('active', a === link));
}));
