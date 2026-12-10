import './navigation.js';
import { $ } from './utils.js';
import { businesses, events } from '../data/demo-data.js';
import { businessCard, eventCard } from './cards.js';

const pick = (list, ids) => ids.map((id) => list.find((x) => x.id === id));
$('#home-businesses').replaceChildren(...pick(businesses, ['b1', 'b2', 'b4']).map((b) => businessCard(b)));
$('#home-events').replaceChildren(...pick(events, ['e7', 'e1', 'e6', 'e3']).map((e) => eventCard(e)));
