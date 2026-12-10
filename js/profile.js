import { user as initial } from './navigation.js';
import { $, h, icon, avatar, photo, toast, empty, fillSelect, formatDate } from './utils.js';
import { currentUser, updateUser, userState, toggleIn, completion } from './auth.js';
import { CITIES, PROFESSIONS, INTERESTS } from './config.js';
import { members, businesses, events } from '../data/demo-data.js';
import { openBusiness, openEvent } from './cards.js';

function header() {
  const user = currentUser();
  const { percent } = completion(user);
  $('#profile-card').replaceChildren(
    h('div', { class: 'profile-banner' }),
    h('div', { class: 'profile-top' },
      avatar(user.name, 'avatar-lg'),
      h('div', { class: 'grow' }, h('h1', { style: 'font-size:1.9rem' }, user.name),
        h('p', {}, user.profession || 'Add your profession'),
        h('p', { class: 'meta' }, h('span', {}, icon('fa-location-dot'), [user.prefs.showCity ? user.city : '', user.country].filter(Boolean).join(', ')),
          h('span', {}, icon('fa-calendar'), `Joined ${new Date(user.joined).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}`))),
      h('a', { class: 'btn btn-outline btn-sm', href: '#edit', onclick: () => setTimeout(() => $('#name').focus(), 0) }, icon('fa-pen'), 'Edit profile')),
    h('div', { class: 'card-pad stack', style: 'border-top:1px solid var(--line)' },
      h('p', {}, user.bio || 'No bio yet. Tell the community a little about yourself.'),
      h('div', { class: 'tags' }, user.interests.length ? user.interests.map((i) => h('span', { class: 'tag' }, i)) : h('span', { class: 'muted small' }, 'No interests selected yet')),
      h('div', {}, h('p', { class: 'small' }, h('strong', {}, `Profile ${percent}% complete`)),
        h('div', { class: 'progress', role: 'progressbar', 'aria-label': 'Profile completion', 'aria-valuenow': percent, 'aria-valuemin': '0', 'aria-valuemax': '100' }, h('i', { style: `width:${percent}%` })))));
}

const row = (lead, title, sub, ...actions) => h('div', { class: 'list-row' }, lead, h('div', { class: 'grow' }, h('h4', {}, title), h('p', { class: 'meta' }, sub)), actions);
const removeBtn = (label, key, id) => h('button', { class: 'icon-btn', type: 'button', 'aria-label': label, onclick: () => { toggleIn(key, id); lists(); toast('Removed'); } }, icon('fa-xmark'));
const section = (id, title, rows, none) => h('section', { class: 'panel', id },
  h('div', { class: 'panel-head' }, h('h2', {}, title), h('span', { class: 'tag' }, String(rows.length))),
  rows.length ? rows : none);

function lists() {
  const s = userState();
  const people = members.filter((m) => s.connections.includes(m.id)).map((m) => row(avatar(m.name), m.name, `${m.profession} · ${m.city} · Sample`, removeBtn(`Remove connection with ${m.name}`, 'connections', m.id)));
  const saved = businesses.filter((b) => s.businesses.includes(b.id)).map((b) => row(photo(b.image, '', { class: 'thumb' }), b.name, `${b.category} · ${b.city}`,
    h('button', { class: 'btn btn-outline btn-sm', type: 'button', onclick: () => openBusiness(b, lists) }, 'View'), removeBtn(`Remove ${b.name}`, 'businesses', b.id)));
  const savedEvents = events.filter((e) => s.events.includes(e.id)).map((e) => row(photo(e.image, '', { class: 'thumb' }), e.title, `${formatDate(e.date)} · ${e.city}`,
    h('button', { class: 'btn btn-outline btn-sm', type: 'button', onclick: () => openEvent(e, lists) }, 'View'), removeBtn(`Remove ${e.title}`, 'events', e.id)));
  const explore = (href, text) => h('a', { class: 'btn btn-outline btn-sm', href }, text);
  $('#lists').replaceChildren(
    section('connections', 'Community connections', people, empty('fa-user-group', 'No connections yet', 'Meet people who share your city or interests.', explore('explore.html', 'Find people'))),
    h('div', { id: 'saved', class: 'dash-col' },
      section('saved-businesses', 'Saved businesses', saved, empty('fa-heart', 'Nothing saved yet', 'Save businesses you want to return to.', explore('businesses.html', 'Browse businesses'))),
      section('saved-events', 'Saved events', savedEvents, empty('fa-bookmark', 'No saved events', 'Bookmark events that catch your eye.', explore('events.html', 'Browse events')))));
}

function form() {
  const user = currentUser();
  $('#city-list').replaceChildren(...CITIES.map((c) => h('option', { value: c })));
  fillSelect($('#profession'), PROFESSIONS, 'Prefer not to say');
  $('#name').value = user.name;
  $('#city').value = user.city;
  $('#profession').value = user.profession;
  $('#bio').value = user.bio;
  $('#interests').replaceChildren(...INTERESTS.map((i) => h('label', { class: 'chip' }, h('input', { type: 'checkbox', name: 'interests', value: i, checked: user.interests.includes(i) }), i)));
}

if (initial) {
  header();
  form();
  lists();
  $('#edit-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const name = data.get('name').trim();
    const city = data.get('city').trim();
    $('#name-error').textContent = name.length < 2 ? 'Enter your full name.' : '';
    $('#city-error').textContent = city.length < 2 ? 'Enter your city.' : '';
    $('#name').setAttribute('aria-invalid', String(name.length < 2));
    $('#city').setAttribute('aria-invalid', String(city.length < 2));
    if (name.length < 2 || city.length < 2) { $(name.length < 2 ? '#name' : '#city').focus(); return; }
    if (!updateUser({ name, city, profession: data.get('profession'), bio: data.get('bio').trim(), interests: data.getAll('interests') })) return;
    header();
    document.querySelectorAll('.side-user b').forEach((el) => { el.textContent = name; });
    toast('Profile saved');
    $('#profile-card').scrollIntoView();
  });
}
