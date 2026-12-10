import './navigation.js';
import { $, h, empty, fillSelect, matches, chipFilter, unique, countLine } from './utils.js';
import { userState } from './auth.js';
import { events } from '../data/demo-data.js';
import { eventCard } from './cards.js';

const CATEGORIES = ['Cultural Events', 'Networking', 'Professional Conferences', 'Food Festivals', 'Social Gatherings', 'Educational Events'];
const filters = { q: '', country: '', city: '', category: '', saved: false };
const sorted = [...events].sort((a, b) => a.date.localeCompare(b.date));

function render() {
  const saved = userState().events;
  const list = sorted.filter((e) => matches(filters.q, e.title, e.category, e.city, e.country, e.venue, e.blurb)
    && (!filters.category || e.category === filters.category)
    && (!filters.country || e.country === filters.country)
    && (!filters.city || e.city === filters.city)
    && (!filters.saved || saved.includes(e.id)));
  countLine($('#count'), list.length, 'sample event');
  const onChange = () => { if (filters.saved) render(); };
  $('#results').replaceChildren(...(list.length ? list.map((e) => eventCard(e, { onChange })) : [
    empty('fa-calendar-days', filters.saved && !saved.length ? 'No saved events yet' : 'No events match', filters.saved && !saved.length ? 'Tap the bookmark on any event to keep it here.' : 'Try another city or category.', h('button', { class: 'btn btn-outline btn-sm', type: 'button', onclick: reset }, 'Show all events')),
  ]));
}

function citiesFor(country) {
  fillSelect($('#city'), unique(events.filter((e) => !country || e.country === country).map((e) => e.city)), 'All cities');
  filters.city = $('#city').value;
}

function chips() {
  chipFilter($('#categories'), CATEGORIES, (v) => { filters.category = v; render(); }, 'All events');
}

function reset() {
  Object.assign(filters, { q: '', country: '', city: '', category: '', saved: false });
  $('#filters').reset();
  $('#saved-only').setAttribute('aria-pressed', 'false');
  citiesFor('');
  chips();
  render();
}

fillSelect($('#country'), unique(events.map((e) => e.country)), 'All countries');
citiesFor('');
chips();
$('#filters').addEventListener('submit', (e) => e.preventDefault());
$('#filters').addEventListener('input', (e) => {
  filters[e.target.name] = e.target.value;
  if (e.target.name === 'country') citiesFor(e.target.value);
  render();
});
$('#saved-only').addEventListener('click', (e) => {
  filters.saved = !filters.saved;
  e.currentTarget.setAttribute('aria-pressed', String(filters.saved));
  render();
});
if (location.hash === '#saved') $('#saved-only').click();
else render();
