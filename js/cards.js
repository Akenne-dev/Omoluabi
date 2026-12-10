/* Business and event cards with their detail dialogs, shared by several pages. */
import { h, icon, photo, img, openModal, toast, formatDate } from './utils.js';
import { currentUser, userState, toggleIn } from './auth.js';

export function requireMember(action) {
  if (currentUser()) return true;
  const next = encodeURIComponent(location.pathname.split('/').pop() || 'index.html');
  openModal({
    title: 'Join to continue',
    body: [h('p', {}, `Create a free demo profile to ${action}. It takes less than a minute and stays on this device.`)],
    actions: [h('a', { class: 'btn btn-primary', href: `signup.html?next=${next}` }, 'Join the Community'), h('a', { class: 'btn btn-outline', href: `login.html?next=${next}` }, 'Log in')],
  });
  return false;
}

export function sampleTag(text = 'Sample listing') {
  return h('span', { class: 'tag tag-sample' }, text);
}

/* Heart / bookmark toggle. All buttons for the same item stay in step. */
export function saveButton(kind, id, name, { wide = false, onChange } = {}) {
  const iconName = kind === 'events' ? 'fa-bookmark' : 'fa-heart';
  const btn = h('button', { type: 'button', class: wide ? 'btn btn-outline' : 'icon-btn', dataset: { save: `${kind}:${id}` } });
  const paint = (el, on) => {
    el.setAttribute('aria-pressed', String(on));
    el.setAttribute('aria-label', `${on ? 'Remove saved' : 'Save'} ${name}`);
    el.replaceChildren(icon(iconName, on ? 'solid' : 'regular'));
    if (el.classList.contains('btn')) el.append(on ? 'Saved' : kind === 'events' ? 'Save event' : 'Save');
  };
  paint(btn, userState()[kind].includes(id));
  btn.addEventListener('click', () => {
    if (!requireMember(kind === 'events' ? 'save events' : 'save businesses')) return;
    const on = toggleIn(kind, id);
    document.querySelectorAll(`[data-save="${kind}:${id}"]`).forEach((el) => paint(el, on));
    toast(on ? `Saved ${name}` : `Removed ${name} from saved`);
    onChange?.(on);
  });
  return btn;
}

export function openBusiness(b, onChange) {
  openModal({
    title: b.name, image: img(b.image), imageAlt: `Illustrative photo for ${b.name}`,
    body: [
      h('div', { class: 'tags' }, h('span', { class: 'tag' }, b.category), sampleTag()),
      h('p', {}, b.about),
      h('div', { class: 'facts' },
        h('div', { class: 'meta' }, h('span', {}, icon('fa-location-dot'), `${b.city}, ${b.country}`)),
        h('div', { class: 'meta' }, h('span', {}, icon('fa-clock'), `${b.hours} (sample hours)`)),
        h('div', { class: 'tags' }, b.services.map((s) => h('span', { class: 'tag' }, s)))),
      h('p', { class: 'note' }, icon('fa-circle-info'), 'Fictional business for demonstration. It has not been verified and cannot be contacted.'),
    ],
    actions: [saveButton('businesses', b.id, b.name, { wide: true, onChange })],
  });
}

export function businessCard(b, { onChange } = {}) {
  return h('article', { class: 'card card-hover card-stack' },
    h('div', { class: 'card-media' }, photo(b.image, `Illustrative photo for ${b.name}`), h('span', { class: 'tag' }, b.category), saveButton('businesses', b.id, b.name, { onChange })),
    h('div', { class: 'card-body' },
      h('h3', {}, b.name),
      h('p', { class: 'meta' }, h('span', {}, icon('fa-location-dot'), `${b.city}, ${b.country}`)),
      h('p', { class: 'small muted' }, b.blurb),
      h('div', { class: 'card-foot' },
        h('button', { class: 'btn btn-outline btn-sm', type: 'button', onclick: () => openBusiness(b, onChange), 'aria-label': `View details for ${b.name}` }, 'View details'),
        sampleTag('Sample'))));
}

function interestButton(e) {
  const btn = h('button', { class: 'btn btn-primary', type: 'button' });
  const paint = () => {
    const on = userState().interests.includes(e.id);
    btn.setAttribute('aria-label', on ? 'Withdraw interest' : 'Register interest');
    btn.replaceChildren(icon(on ? 'fa-check' : 'fa-hand'), on ? 'Interest registered (undo)' : 'Register interest');
  };
  paint();
  btn.addEventListener('click', () => {
    if (!requireMember('register interest')) return;
    const on = toggleIn('interests', e.id);
    paint();
    toast(on ? 'Interest noted on this device. No booking has been made.' : 'Interest withdrawn');
  });
  return btn;
}

export function openEvent(e, onChange) {
  openModal({
    title: e.title, image: img(e.image), imageAlt: `Illustrative photo for ${e.title}`,
    body: [
      h('div', { class: 'tags' }, h('span', { class: 'tag' }, e.category), sampleTag('Sample event')),
      h('p', {}, e.blurb),
      h('div', { class: 'facts' },
        h('div', { class: 'meta' }, h('span', {}, icon('fa-calendar'), `${formatDate(e.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}, ${e.time}`)),
        h('div', { class: 'meta' }, h('span', {}, icon('fa-location-dot'), `${e.venue}, ${e.city}, ${e.country}`))),
      h('p', { class: 'note' }, icon('fa-circle-info'), 'Demonstration event: there are no tickets, organisers or bookings. Registering interest is saved only on this device.'),
    ],
    actions: [interestButton(e), saveButton('events', e.id, e.title, { wide: true, onChange })],
  });
}

export function eventCard(e, { onChange } = {}) {
  return h('article', { class: 'card card-hover card-stack' },
    h('div', { class: 'card-media' }, photo(e.image, `Illustrative photo for ${e.title}`), h('span', { class: 'tag' }, e.category), saveButton('events', e.id, e.title, { onChange })),
    h('div', { class: 'card-body' },
      h('p', { class: 'meta' }, h('span', {}, icon('fa-calendar'), formatDate(e.date)), h('span', {}, icon('fa-location-dot'), `${e.city}, ${e.country}`)),
      h('h3', {}, e.title),
      h('p', { class: 'small muted' }, e.venue),
      h('p', { class: 'small muted' }, e.blurb),
      h('div', { class: 'card-foot' },
        h('button', { class: 'btn btn-outline btn-sm', type: 'button', onclick: () => openEvent(e, onChange), 'aria-label': `View details for ${e.title}` }, 'View details'),
        sampleTag('Sample event'))));
}
