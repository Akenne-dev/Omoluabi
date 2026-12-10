import { user } from './navigation.js';
import { $, h, icon, avatar, openModal, toast, empty, fillSelect, matches, chipFilter, countLine } from './utils.js';
import { COUNTRIES, CITIES, PROFESSIONS, INTERESTS } from './config.js';
import { userState, toggleIn } from './auth.js';
import { members } from '../data/demo-data.js';
import { requireMember, sampleTag } from './cards.js';

const filters = { q: '', country: '', city: '', profession: '', interest: '' };
const me = user && user.prefs.discoverable ? {
  id: 'me', name: user.name, city: user.city, country: user.country, profession: user.profession || 'Other',
  interests: user.interests, intro: user.bio || 'Add a short bio on your profile so people can get to know you.', isMe: true,
} : null;
const everyone = me ? [me, ...members] : members;

function connectButton(m) {
  const btn = h('button', { type: 'button', class: 'btn btn-primary btn-sm', dataset: { connect: m.id } });
  const paint = (el) => {
    const on = userState().connections.includes(m.id);
    el.setAttribute('aria-pressed', String(on));
    el.replaceChildren(icon(on ? 'fa-user-check' : 'fa-user-plus'), on ? 'Connected' : 'Connect');
  };
  paint(btn);
  btn.addEventListener('click', () => {
    if (!requireMember('connect with members')) return;
    const on = toggleIn('connections', m.id);
    document.querySelectorAll(`[data-connect="${m.id}"]`).forEach(paint);
    toast(on ? `Connected with ${m.name} (demo)` : `Connection with ${m.name} removed`);
  });
  return btn;
}

function details(m) {
  const location = [m.isMe && !user.prefs.showCity ? '' : m.city, m.country].filter(Boolean).join(', ');
  const profession = m.isMe && !user.prefs.showProfession ? 'Profession hidden' : m.profession;
  return { location, profession };
}

function viewProfile(m) {
  const d = details(m);
  openModal({
    title: m.name,
    body: [
      h('div', { class: 'member-head' }, avatar(m.name, 'avatar-lg'), h('div', {}, h('p', {}, d.profession), h('p', { class: 'meta' }, h('span', {}, icon('fa-location-dot'), d.location)))),
      h('p', {}, m.intro),
      h('div', { class: 'tags' }, m.interests.map((i) => h('span', { class: 'tag' }, i))),
      h('p', { class: 'note' }, icon('fa-circle-info'), m.isMe ? 'This is how your card appears to you in the demo.' : 'Fictional demonstration profile. This is not a real member.'),
    ],
    actions: [m.isMe ? h('a', { class: 'btn btn-primary', href: 'profile.html' }, 'Edit my profile') : connectButton(m)],
  });
}

function card(m) {
  const d = details(m);
  return h('article', { class: 'card card-hover member' },
    h('div', { class: 'member-head' }, avatar(m.name), h('div', {}, h('h3', {}, m.name), h('p', { class: 'meta' }, h('span', {}, icon('fa-location-dot'), d.location)))),
    h('div', { class: 'tags' }, h('span', { class: 'tag' }, d.profession), m.isMe ? h('span', { class: 'tag' }, 'You') : sampleTag('Sample profile')),
    h('p', { class: 'small muted' }, m.intro),
    h('p', { class: 'meta' }, h('span', {}, icon('fa-heart'), m.interests.join(' · ') || 'No interests yet')),
    h('div', { class: 'card-foot' },
      h('button', { type: 'button', class: 'btn btn-outline btn-sm', onclick: () => viewProfile(m), 'aria-label': `View profile of ${m.name}` }, 'View Profile'),
      m.isMe ? null : connectButton(m)));
}

function render() {
  const list = everyone.filter((m) => matches(filters.q, m.name, m.city, m.country, m.profession, m.interests, m.intro)
    && (!filters.country || m.country === filters.country)
    && (!filters.city || m.city === filters.city)
    && (!filters.profession || m.profession === filters.profession)
    && (!filters.interest || m.interests.includes(filters.interest)));
  countLine($('#count'), list.length, 'profile');
  $('#results').replaceChildren(...(list.length ? list.map(card) : [empty('fa-user-group', 'No one matches yet', 'Try a different city or fewer filters.', h('button', { class: 'btn btn-outline btn-sm', type: 'button', onclick: reset }, 'Clear filters'))]));
}

function reset() {
  Object.keys(filters).forEach((k) => { filters[k] = ''; });
  $('#filters').reset();
  setupChips();
  render();
}

function setupChips() {
  chipFilter($('#interest-chips'), INTERESTS, (v) => { filters.interest = v; render(); }, 'All interests');
}

fillSelect($('#country'), COUNTRIES.slice(0, 5), 'All countries');
fillSelect($('#city'), CITIES, 'All cities');
fillSelect($('#profession'), PROFESSIONS, 'All professions');
$('#filters').addEventListener('submit', (e) => e.preventDefault());
$('#filters').addEventListener('input', (e) => { filters[e.target.name] = e.target.value; render(); });
$('#reset').addEventListener('click', reset);
setupChips();
const city = new URLSearchParams(location.search).get('city');
if (CITIES.includes(city)) { $('#city').value = city; filters.city = city; }
render();
