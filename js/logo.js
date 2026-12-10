/* The Omoluabi mark: a person standing within leaves, held inside an oval of community. */
import { h } from './utils.js';

const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs) => {
  const node = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
};

export function mark(light = false) {
  const color = light ? '#FAF9F5' : '#103F32';
  const svg = el('svg', { viewBox: '0 0 48 48', 'aria-hidden': 'true', focusable: 'false' });
  const line = { fill: 'none', stroke: color, 'stroke-width': '2.6', 'stroke-linecap': 'round' };
  svg.append(
    el('ellipse', { cx: '24', cy: '24', rx: '17', ry: '21', ...line }),
    el('circle', { cx: '24', cy: '12.5', r: '3.6', fill: color }),
    el('path', { d: 'M24 17.5c-2.8 5-2.8 15 0 23 2.8-8 2.8-18 0-23Z', fill: color }),
    el('path', { d: 'M21 39C11 34 9 24 12 15c1 9 5 12 9 14M27 39c10-5 12-15 9-24-1 9-5 12-9 14', ...line }),
  );
  return svg;
}

export const logo = (light = false) => h('span', { class: `logo${light ? ' logo-light' : ''}` },
  mark(light),
  h('span', {}, h('b', {}, 'OMOLUABI'), h('small', {}, 'THE GLOBAL NIGERIAN COMMUNITY')));
