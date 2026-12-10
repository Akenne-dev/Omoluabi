import { user } from './navigation.js';
import { $, h, icon, toast, store } from './utils.js';
import { userState, setState } from './auth.js';
import { todaysProverb, proverbs } from '../data/demo-data.js';
import { requireMember } from './cards.js';

const values = [
  ['Ìwà rere', 'Good character', 'The heart of Omoluabi: doing right consistently, whether or not anyone is watching.'],
  ['Òtítọ́', 'Truthfulness and honesty', 'Speaking truthfully and keeping your word, even when it costs something.'],
  ['Ọ̀wọ̀', 'Respect', 'Honouring elders, peers and the young, and listening before judging.'],
  ['Ìwà pẹ̀lẹ́', 'Gentleness and good manners', 'Calm, considerate conduct. Strength that does not need to be loud.'],
  ['Ìrẹ̀lẹ̀', 'Humility', 'Staying teachable, and letting your work speak before your boasts.'],
  ['Ojúṣe', 'Responsibility', 'Knowing your duty to family and community, and carrying it out.'],
  ['Ìfọkànsìn', 'Dedication and commitment', 'Giving your heart to what you take on and seeing it through.'],
];

$('#values').replaceChildren(...values.map(([yo, en, more]) => {
  const hint = h('span', { class: 'hintline' }, 'Tap to reflect +');
  const detail = h('span', { class: 'more', hidden: true }, more);
  return h('button', {
    type: 'button', class: 'flip', 'aria-expanded': 'false',
    onclick: (e) => {
      const open = e.currentTarget.getAttribute('aria-expanded') !== 'true';
      e.currentTarget.setAttribute('aria-expanded', String(open));
      detail.hidden = !open;
      hint.textContent = open ? 'Close −' : 'Tap to reflect +';
    },
  }, h('span', { class: 'yo', lang: 'yo' }, yo), h('strong', {}, en), detail, hint);
}));

let current = proverbs.indexOf(todaysProverb());
function showProverb() {
  const p = proverbs[current];
  $('#daily-yo').textContent = p.yo;
  $('#daily-en').textContent = p.en;
  $('#daily-note').textContent = p.note;
}
$('#next-proverb').addEventListener('click', () => { current = (current + 1) % proverbs.length; showProverb(); });
showProverb();

/* Pledge: saved to the member's profile, or to this browser for visitors. */
const GUEST_KEY = 'omo:pledge';
const pledged = () => (user ? userState().pledged : store.get(GUEST_KEY));
const button = $('#pledge');
const message = $('#pledge-message');

function paint() {
  const when = pledged();
  button.setAttribute('aria-pressed', String(Boolean(when)));
  button.replaceChildren(icon(when ? 'fa-check' : 'fa-hand-holding-heart'), when ? 'Values embraced' : 'I Embrace the Omoluabi Values');
  button.disabled = Boolean(when);
  message.hidden = !when;
  $('#pledge-undo').hidden = !when;
  if (when) {
    const date = new Date(when).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    $('#pledge-text').textContent = `${user ? `${user.name.split(' ')[0]}, you` : 'You'} embraced the Omoluabi values on ${date}. Ìwà l’ẹwà: let character be your beauty.`;
  }
}

function savePledge(value) {
  if (user) setState('pledged', value);
  else if (value) store.set(GUEST_KEY, value);
  else store.remove(GUEST_KEY);
  paint();
}

button.addEventListener('click', () => { savePledge(Date.now()); toast('Ẹ ṣé. Thank you for embracing the values.'); });
$('#pledge-undo').addEventListener('click', () => savePledge(null));
if (!user) $('#pledge-join').hidden = false;
paint();
$('#pledge-join button').addEventListener('click', () => requireMember('keep your pledge on your profile'));
