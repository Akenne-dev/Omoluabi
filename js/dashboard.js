import { user } from './navigation.js';
import { $, h, icon, avatar, photo, formatDate, relativeTime, toast } from './utils.js';
import { userState, toggleIn, completion } from './auth.js';
import { members, businesses, events, opportunities, todaysProverb } from '../data/demo-data.js';
import { getPosts } from './posts.js';
import { openBusiness, openEvent } from './cards.js';

const panel = (title, href, linkText, ...content) => h('section', { class: 'panel' },
  h('div', { class: 'panel-head' }, h('h2', {}, title), href ? h('a', { class: 'text-link', href }, linkText, icon('fa-arrow-right')) : null),
  content);

function welcome() {
  const hour = new Date().getHours();
  const [greeting, yoruba] = hour < 12 ? ['Good morning', 'Ẹ kú àárọ̀'] : hour < 17 ? ['Good afternoon', 'Ẹ kú ọ̀sán'] : ['Good evening', 'Ẹ kú ìrọ̀lẹ́'];
  const { percent, missing } = completion(user);
  const label = { bio: 'a short bio', interests: 'your interests', profession: 'your profession', city: 'your city', country: 'your country', name: 'your name' };
  return h('section', { class: 'welcome span' },
    h('div', {},
      h('p', { class: 'eyebrow' }, yoruba),
      h('h1', {}, `${greeting}, ${user.name.split(' ')[0]}.`),
      h('p', {}, 'Your community is growing. Here’s what’s happening around you.'),
      h('div', { class: 'row-wrap' }, h('a', { class: 'btn btn-light btn-sm', href: 'community.html#new-post' }, 'Share an update'), h('a', { class: 'btn btn-outline btn-sm', href: 'explore.html' }, 'Find your people'))),
    h('div', { class: 'completion' },
      h('strong', {}, `Profile ${percent}% complete`),
      h('div', { class: 'progress', role: 'progressbar', 'aria-valuenow': percent, 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-label': 'Profile completion' }, h('i', { style: `width:${percent}%` })),
      h('p', {}, missing.length ? `Add ${label[missing[0]]} to help people get to know you.` : 'Beautiful. Your profile is complete.'),
      h('a', { href: 'profile.html#edit' }, missing.length ? 'Complete profile' : 'View profile')));
}

function overview() {
  const s = userState();
  const stat = (value, label, href) => h('a', { class: 'panel card-hover', href }, h('b', {}, String(value)), h('span', {}, label));
  return h('section', { class: 'overview span', 'aria-label': 'Your community overview' },
    stat(s.connections.length, 'Connections', 'profile.html#connections'),
    stat(s.businesses.length, 'Saved businesses', 'profile.html#saved'),
    stat(s.events.length, 'Saved events', 'profile.html#saved'),
    stat(getPosts().filter((p) => p.author === user.email).length, 'Your posts', 'community.html'));
}

function suggestions() {
  const connected = userState().connections;
  // Same city first, then shared interests.
  const score = (m) => (m.city === user.city ? 3 : 0) + (m.country === user.country ? 1 : 0) + m.interests.filter((i) => user.interests.includes(i)).length;
  const list = members.filter((m) => !connected.includes(m.id) && m.name !== user.name).sort((a, b) => score(b) - score(a)).slice(0, 3);
  return panel('People to meet', 'explore.html', 'See all',
    list.map((m) => h('div', { class: 'list-row' }, avatar(m.name),
      h('div', { class: 'grow' }, h('h4', {}, m.name), h('p', { class: 'meta' }, `${m.profession} · ${m.city}`)),
      h('button', {
        class: 'icon-btn', type: 'button', 'aria-label': `Connect with ${m.name}`,
        onclick: () => { toggleIn('connections', m.id); render(); toast(`Connected with ${m.name} (demo)`); },
      }, icon('fa-user-plus')))),
    list.length ? h('p', { class: 'small muted' }, 'Sample profiles') : h('p', { class: 'muted' }, 'You have connected with everyone in this demo.'));
}

function upcoming() {
  const today = new Date().toLocaleDateString('en-CA');
  const sorted = events.filter((e) => e.date >= today).sort((a, b) => (b.city === user.city) - (a.city === user.city) || a.date.localeCompare(b.date)).slice(0, 3);
  return panel('Upcoming events', 'events.html', 'All events',
    sorted.map((e) => h('div', { class: 'list-row' },
      h('div', { class: 'date-block' }, h('b', {}, formatDate(e.date, { day: 'numeric' })), h('small', {}, formatDate(e.date, { month: 'short' }))),
      h('div', { class: 'grow' }, h('h4', {}, e.title), h('p', { class: 'meta' }, `${e.city} · Sample event`)),
      h('button', { class: 'icon-btn', type: 'button', 'aria-label': `View ${e.title}`, onclick: () => openEvent(e, render) }, icon('fa-chevron-right')))),
    sorted.length ? null : h('p', { class: 'muted' }, 'No upcoming sample events.'));
}

function reminders() {
  if (!user.prefs.eventReminders) return null;
  const s = userState();
  const mine = events.filter((e) => s.interests.includes(e.id) || s.events.includes(e.id)).sort((a, b) => a.date.localeCompare(b.date));
  if (!mine.length) return null;
  return h('p', { class: 'notice span' }, icon('fa-bell'), h('span', {}, `Reminder: ${mine[0].title} is on ${formatDate(mine[0].date)} in ${mine[0].city}. `, h('a', { class: 'linklike', href: 'events.html#saved' }, 'Saved events')));
}

function posts() {
  return panel('Community conversations', 'community.html', 'Open board',
    getPosts().slice(0, 3).map((p) => h('a', { class: 'list-row', href: 'community.html' }, avatar(p.name),
      h('div', { class: 'grow' }, h('h4', {}, p.name), h('p', { class: 'small clamp' }, p.text), h('p', { class: 'meta' }, `${p.category} · ${relativeTime(p.created)} · ${p.comments.length} comment${p.comments.length === 1 ? '' : 's'}`)))));
}

function featured() {
  const list = [...businesses].sort((a, b) => (b.city === user.city) - (a.city === user.city)).slice(0, 3);
  return panel('Nigerian businesses to discover', 'businesses.html', 'Directory',
    list.map((b) => h('div', { class: 'list-row' }, photo(b.image, '', { class: 'thumb' }),
      h('div', { class: 'grow' }, h('h4', {}, b.name), h('p', { class: 'meta' }, `${b.category} · ${b.city}`)),
      h('button', { class: 'btn btn-outline btn-sm', type: 'button', 'aria-label': `View ${b.name}`, onclick: () => openBusiness(b, render) }, 'View'))),
    h('p', { class: 'small muted' }, 'Sample listings'));
}

function opportunityList() {
  return panel('Opportunities for you', 'opportunities.html', 'Explore',
    opportunities.slice(0, 3).map((o) => h('a', { class: 'list-row', href: 'opportunities.html' },
      h('div', { class: 'date-block' }, icon('fa-briefcase')),
      h('div', { class: 'grow' }, h('h4', {}, o.title), h('p', { class: 'meta' }, `${o.category} · ${o.location} · Sample`)))));
}

function proverb() {
  if (!user.prefs.dailyProverb) return null;
  const p = todaysProverb();
  return h('section', { class: 'panel proverb-card' },
    h('p', { class: 'eyebrow' }, 'Proverb of the day'),
    h('p', { class: 'yo', lang: 'yo' }, p.yo),
    h('p', {}, h('strong', {}, p.en)),
    h('p', { class: 'small muted' }, p.note),
    h('a', { class: 'text-link', href: 'culture.html' }, 'Cultural corner', icon('fa-arrow-right')));
}

function render() {
  const left = [user.prefs.communityHighlights ? posts() : null, opportunityList(), featured()];
  const right = [proverb(), upcoming(), suggestions()];
  $('#dash').replaceChildren(...[
    welcome(), overview(), reminders(),
    h('div', { class: 'dash-col' }, left),
    h('div', { class: 'dash-col' }, right),
  ].filter(Boolean));
}

if (user) render();
