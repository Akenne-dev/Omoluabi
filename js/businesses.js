import './navigation.js';
import { $, h, empty, fillSelect, matches, chipFilter, unique, countLine } from './utils.js';
import { userState } from './auth.js';
import { businesses } from '../data/demo-data.js';
import { businessCard } from './cards.js';

const CATEGORIES = ['Food and Restaurants', 'Fashion and Beauty', 'Catering', 'Photography', 'Technology', 'Professional Services', 'Events and Entertainment', 'Retail and Groceries', 'Travel and Hospitality'];
const filters = { q: '', country: '', city: '', category: '', saved: false };

function render() {
  const saved = userState().businesses;
  const list = businesses.filter((b) => matches(filters.q, b.name, b.category, b.city, b.blurb, b.services)
    && (!filters.category || b.category === filters.category)
    && (!filters.country || b.country === filters.country)
    && (!filters.city || b.city === filters.city)
    && (!filters.saved || saved.includes(b.id)));
  countLine($('#count'), list.length, 'sample business', 'sample businesses');
  const onChange = () => { if (filters.saved) render(); };
  const nothing = filters.saved && !saved.length
    ? empty('fa-heart', 'No saved businesses yet', 'Tap the heart on any listing to keep it here.', h('button', { class: 'btn btn-outline btn-sm', type: 'button', onclick: reset }, 'Browse all'))
    : empty('fa-store', 'No businesses found', 'Try another search term or remove a filter.', h('button', { class: 'btn btn-outline btn-sm', type: 'button', onclick: reset }, 'Clear filters'));
  $('#results').replaceChildren(...(list.length ? list.map((b) => businessCard(b, { onChange })) : [nothing]));
}

function citiesFor(country) {
  fillSelect($('#city'), unique(businesses.filter((b) => !country || b.country === country).map((b) => b.city)), 'All cities');
  filters.city = $('#city').value;
}

function chips() {
  chipFilter($('#categories'), CATEGORIES, (v) => { filters.category = v; render(); }, 'All categories');
}

function reset() {
  Object.assign(filters, { q: '', country: '', city: '', category: '', saved: false });
  $('#filters').reset();
  $('#saved-only').setAttribute('aria-pressed', 'false');
  citiesFor('');
  chips();
  render();
}

fillSelect($('#country'), unique(businesses.map((b) => b.country)), 'All countries');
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
