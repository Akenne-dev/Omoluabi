/* The Omoluabi mark: three people, arms linked in a circle, around a shared gold centre. */
import { h } from './utils.js';

const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs) => {
  const node = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
};

export function mark(light = false) {
  const svg = el('svg', { viewBox: '0 0 48 48', 'aria-hidden': 'true', focusable: 'false' });
  const ring = light ? '#A8BDA7' : '#176B50';
  [0, 120, 240].forEach((angle) => {
    const g = el('g', { transform: `rotate(${angle} 24 24)` });
    g.append(
      el('path', { d: 'M12.3 14.2A15.3 15.3 0 0 1 35.7 14.2', fill: 'none', stroke: ring, 'stroke-width': '4.6', 'stroke-linecap': 'round' }),
      el('circle', { cx: '24', cy: '14.6', r: '4.1', fill: light ? '#FAF9F5' : '#103F32' }),
    );
    svg.append(g);
  });
  svg.append(el('circle', { cx: '24', cy: '24', r: '3.4', fill: '#C6A66B' }));
  return svg;
}

export const logo = (light = false) => h('span', { class: `logo${light ? ' logo-light' : ''}` },
  mark(light),
  h('span', {}, h('b', {}, 'OMOLUABI'), h('small', {}, 'Rooted in character. Connected by community.')));
