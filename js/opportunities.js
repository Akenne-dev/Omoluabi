import { user } from './navigation.js';
import { $, h, icon, avatar, toast, openModal, empty, matches, chipFilter, countLine, formatDate } from './utils.js';
import { userState, setState } from './auth.js';
import { opportunities, mentors } from '../data/demo-data.js';
import { sampleTag } from './cards.js';

const CATEGORIES = ['Mentorship', 'Career development', 'Job opportunities', 'Business networking', 'Entrepreneurship', 'Scholarships and educational resources', 'Professional communities'];
const filters = { q: '', category: '' };

function learnMore(o) {
  openModal({
    title: o.title,
    body: [
      h('div', { class: 'tags' }, h('span', { class: 'tag' }, o.category), sampleTag('Sample opportunity')),
      h('p', {}, o.detail),
      h('div', { class: 'facts' },
        h('div', { class: 'meta' }, h('span', {}, icon('fa-building'), o.provider)),
        h('div', { class: 'meta' }, h('span', {}, icon('fa-location-dot'), o.location)),
        o.deadline ? h('div', { class: 'meta' }, h('span', {}, icon('fa-hourglass-half'), `Sample deadline: ${formatDate(o.deadline)}`)) : null),
      h('p', { class: 'note' }, icon('fa-circle-info'), 'Illustrative content only. This is not a real vacancy, programme or scholarship.'),
    ],
  });
}

function card(o) {
  return h('article', { class: 'card card-hover card-stack' }, h('div', { class: 'card-body' },
    h('div', { class: 'tags' }, h('span', { class: 'tag' }, o.category), sampleTag('Sample')),
    h('h3', {}, o.title),
    h('p', { class: 'meta' }, h('span', {}, icon('fa-building'), o.provider)),
    h('p', { class: 'meta' }, h('span', {}, icon('fa-location-dot'), o.location), o.deadline ? h('span', {}, icon('fa-hourglass-half'), `Closes ${formatDate(o.deadline)}`) : null),
    h('p', { class: 'small muted' }, o.blurb),
    h('div', { class: 'card-foot' }, h('button', { class: 'btn btn-outline btn-sm', type: 'button', onclick: () => learnMore(o), 'aria-label': `Learn more about ${o.title}` }, 'Learn More'))));
}

function render() {
  const list = opportunities.filter((o) => (!filters.category || o.category === filters.category) && matches(filters.q, o.title, o.provider, o.category, o.location, o.blurb));
  countLine($('#count'), list.length, 'sample opportunity', 'sample opportunities');
  $('#results').replaceChildren(...(list.length ? list.map(card) : [empty('fa-briefcase', 'Nothing matches yet', 'Try a different category or search term.')]));
}

function requestForm(m) {
  const message = h('textarea', { class: 'input', id: 'mentor-msg', maxlength: '500', 'aria-describedby': 'mentor-error' });
  const error = h('p', { class: 'error', id: 'mentor-error', role: 'alert' });
  const form = h('form', {
    class: 'stack', novalidate: true,
    onsubmit: (e) => {
      e.preventDefault();
      if (message.value.trim().length < 20) {
        error.textContent = 'Tell your mentor a little more (at least 20 characters).';
        message.setAttribute('aria-invalid', 'true');
        message.focus();
        return;
      }
      setState('mentorships', [...userState().mentorships, { id: m.id, message: message.value.trim(), created: Date.now() }]);
      modal.close();
      renderMentors();
      toast('Request saved (demo). No message was sent.');
      document.getElementById(`mentor-${m.id}`)?.focus();
    },
  },
    h('div', { class: 'field' }, h('label', { for: 'mentor-msg' }, 'What would you like help with?'), message, error),
    h('p', { class: 'note' }, icon('fa-circle-info'), 'Mentors shown are fictional. Your request stays on this device.'),
    h('button', { class: 'btn btn-primary', type: 'submit' }, 'Send demo request'));
  const modal = openModal({ title: `Request mentorship from ${m.name}`, body: [form] });
  message.focus();
}

function mentorCard(m) {
  const requested = userState().mentorships.some((r) => r.id === m.id);
  return h('article', { class: 'card member' },
    h('div', { class: 'member-head' }, avatar(m.name), h('div', {}, h('h3', {}, m.name), h('p', { class: 'small muted' }, m.role))),
    h('p', { class: 'meta' }, h('span', {}, icon('fa-location-dot'), m.location)),
    h('div', { class: 'tags' }, m.topics.map((t) => h('span', { class: 'tag' }, t)), sampleTag('Sample mentor')),
    h('div', { class: 'card-foot' }, h('button', {
      class: 'btn btn-primary btn-sm', type: 'button', id: `mentor-${m.id}`, 'aria-pressed': String(requested),
      onclick: () => {
        if (!requested) { requestForm(m); return; }
        setState('mentorships', userState().mentorships.filter((r) => r.id !== m.id));
        renderMentors();
        toast('Request withdrawn');
      },
    }, icon(requested ? 'fa-check' : 'fa-handshake'), requested ? 'Requested (withdraw)' : 'Request Mentorship')));
}

function renderMentors() {
  // Members are not offered themselves as a mentor.
  $('#mentors').replaceChildren(...mentors.filter((m) => m.name !== user.name).map(mentorCard));
}

if (user) {
  chipFilter($('#categories'), CATEGORIES, (v) => { filters.category = v; render(); }, 'All');
  $('#search').addEventListener('input', (e) => { filters.q = e.target.value; render(); });
  render();
  renderMentors();
}
