import './navigation.js';
import { $, h, store, toast, icon, openModal } from './utils.js';

const form = $('#contact-form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const fields = [$('#c-name'), $('#c-email'), $('#c-message')];
  const bad = fields.find((f) => !f.value.trim() || (f.type === 'email' && !f.checkValidity()));
  fields.forEach((f) => f.setAttribute('aria-invalid', String(f === bad)));
  $('#c-error').textContent = bad ? 'Please complete every field with a valid email address.' : '';
  if (bad) { bad.focus(); return; }
  const messages = store.get('omo:messages', []);
  if (!store.set('omo:messages', [...messages, { name: fields[0].value, email: fields[1].value, message: fields[2].value, created: Date.now() }])) return;
  form.reset();
  openModal({ title: 'Thank you', body: [h('p', {}, 'Your message was saved on this device. Because this is a prototype, nothing has been sent to anyone.'), h('p', { class: 'note' }, icon('fa-circle-info'), 'A live version would deliver this to the Omoluabi team.')] });
  toast('Message saved (demo)');
});
