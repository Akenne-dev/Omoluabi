/*
 * Builds the shared shell (public header + footer, or member sidebar) around <main>,
 * guards member pages and applies appearance preferences.
 * <body data-shell="public | auto | member | bare">
 */
import { PUBLIC_LINKS, APP_LINKS, BOTTOM_LINKS } from './config.js';
import { $, $$, h, icon, avatar, openModal } from './utils.js';
import { currentUser, logout } from './auth.js';
import { logo } from './logo.js';

const body = document.body;
const mode = body.dataset.shell || 'public';
const page = location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
const isCurrent = (href) => href.replace(/\.html$/, '') === page;
const link = (href, ...children) => h('a', { href, 'aria-current': isCurrent(href) ? 'page' : false }, children);

export const user = currentUser();

export function applyAppearance(prefs = currentUser()?.prefs) {
  const root = document.documentElement;
  root.dataset.theme = prefs?.theme === 'dark' ? 'dark' : 'light';
  root.dataset.text = prefs?.largeText ? 'large' : '';
  root.dataset.motion = prefs?.reduceMotion ? 'reduced' : '';
}

export function signOut() {
  logout();
  location.href = 'index.html';
}

const LEGAL = {
  privacy: ['Privacy Policy', [
    ['What this demonstration stores', 'Your demo profile, saved items, posts, comments and preferences are kept in your own browser storage. Nothing is sent to an Omoluabi server, because there is none.'],
    ['Passwords', 'Passwords are checked for format in the form and then discarded. They are never stored.'],
    ['Third parties', 'Pages load fonts from Google Fonts and icons from cdnjs. Those providers receive standard request information such as your IP address.'],
    ['Your control', 'You can download or delete your demo data from Settings, or clear this site’s data in your browser.'],
  ]],
  terms: ['Terms of Use', [
    ['Prototype only', 'Omoluabi is a product demonstration. Members, businesses, events, mentors and opportunities shown are fictional samples, not real listings or offers.'],
    ['No professional advice', 'Relocation and settling-in content is general community information. It is not legal, immigration, financial or medical advice.'],
    ['Good character', 'Treat others with respect. Do not post private information, abuse or anything unlawful, even in a demo.'],
    ['Before launch', 'These terms are placeholders and must be replaced with legally reviewed documents before any real service operates.'],
  ]],
};

export function showLegal(kind) {
  const [title, parts] = LEGAL[kind];
  openModal({ title, body: [h('div', { class: 'prose' }, parts.map(([t, p]) => [h('h4', {}, t), h('p', {}, p)]))] });
}

function showSocial(name) {
  openModal({
    title: `Omoluabi on ${name}`,
    body: [h('p', {}, `There is no official ${name} account yet. This is a product prototype, and social channels will be linked here at launch.`)],
  });
}

function mobileToggle(button, set) {
  button.addEventListener('click', () => set(button.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') { set(false); button.focus(); }
  });
}

function publicHeader() {
  const actions = user
    ? [h('a', { class: 'btn btn-primary btn-sm', href: 'dashboard.html' }, 'My dashboard')]
    : [h('a', { class: 'btn btn-outline btn-sm', href: 'login.html' }, 'Log in'), h('a', { class: 'btn btn-primary btn-sm', href: 'signup.html' }, 'Join the Community')];
  const menuBtn = h('button', { class: 'icon-btn menu-btn', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'mobile-menu', 'aria-label': 'Open menu' }, icon('fa-bars'));
  const menu = h('nav', { class: 'mobile-menu', id: 'mobile-menu', 'aria-label': 'Mobile' },
    PUBLIC_LINKS.map(([href, text]) => link(href, text)),
    h('div', { class: 'stack' }, actions.map((a) => { const c = a.cloneNode(true); c.className = c.className.replace('btn-sm', 'btn-block'); return c; })));
  const header = h('header', { class: 'site-header' },
    h('div', { class: 'container' },
      h('a', { href: 'index.html', 'aria-label': 'Omoluabi home' }, logo()),
      h('nav', { class: 'site-nav', 'aria-label': 'Primary' }, h('ul', { class: 'nav-list' }, PUBLIC_LINKS.map(([href, text]) => h('li', {}, link(href, text))))),
      h('div', { class: 'header-actions' }, actions, menuBtn)),
    menu);

  const set = (open) => {
    menu.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menuBtn.replaceChildren(icon(open ? 'fa-xmark' : 'fa-bars'));
    body.style.overflow = open ? 'hidden' : '';
  };
  mobileToggle(menuBtn, set);
  matchMedia('(min-width: 1181px)').addEventListener('change', () => set(false));
  return header;
}

function footer() {
  const col = (title, items) => h('div', {}, h('h4', {}, title), h('ul', { class: 'foot-list' }, items.map((i) => h('li', {}, i))));
  const a = (href, text) => h('a', { href }, text);
  const legalBtn = (kind) => h('button', { class: 'linklike', type: 'button', style: 'text-decoration:none;font-weight:400', onclick: () => showLegal(kind) }, LEGAL[kind][0]);
  return h('footer', { class: 'site-footer' }, h('div', { class: 'container' },
    h('div', { class: 'footer-grid' },
      h('div', {}, logo(true),
        h('p', { style: 'margin-top:16px;max-width:34ch' }, 'The Global Nigerian Community. A digital home for Nigerians at home and across the diaspora.'),
        h('div', { class: 'socials' }, [['Instagram', 'fa-instagram'], ['LinkedIn', 'fa-linkedin-in'], ['X', 'fa-x-twitter'], ['YouTube', 'fa-youtube']].map(([name, ic]) =>
          h('button', { class: 'icon-btn', type: 'button', 'aria-label': `Omoluabi on ${name}`, onclick: () => showSocial(name) }, icon(ic, 'brands'))))),
      col('Explore', [a('about.html', 'About'), a('explore.html', 'Community'), a('businesses.html', 'Businesses'), a('events.html', 'Events')]),
      col('Community', [a('community.html', 'Community Board'), a('opportunities.html', 'Opportunities'), a('culture.html', 'Culture & Values'), a('signup.html', 'Join us')]),
      col('Resources', [a('welcome.html', 'Relocation Guide'), a('about.html#roadmap', 'Roadmap'), a('about.html#contact', 'Contact'), legalBtn('privacy'), legalBtn('terms')])),
    h('div', { class: 'footer-bottom' },
      h('span', {}, `© ${new Date().getFullYear()} Omoluabi. Product demonstration.`),
      h('span', { class: 'yo' }, 'Rooted in character. Connected by community.'))));
}

function appShell(main) {
  const logoutBtn = () => h('button', { type: 'button', onclick: signOut }, icon('fa-right-from-bracket'), 'Logout');
  const sidebar = h('aside', { class: 'sidebar', id: 'sidebar', 'aria-label': 'Member navigation' },
    h('a', { href: 'dashboard.html', 'aria-label': 'Omoluabi dashboard' }, logo(true)),
    h('nav', { class: 'side-nav' }, h('ul', { class: 'nav-list' },
      APP_LINKS.map(([href, text, ic]) => h('li', {}, link(href, icon(ic), text))),
      h('li', {}, logoutBtn()))),
    h('a', { class: 'side-user', href: 'profile.html' }, avatar(user.name, 'avatar-sm'),
      h('span', {}, h('b', {}, user.name), h('small', {}, [user.city, user.country].filter(Boolean).join(', ')))));

  const menuBtn = h('button', { class: 'icon-btn menu-btn', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'sidebar', 'aria-label': 'Open navigation' }, icon('fa-bars'));
  const panel = h('div', { class: 'dropdown-panel', id: 'account-menu', hidden: true },
    h('a', { href: 'profile.html' }, icon('fa-user'), 'My profile'),
    h('a', { href: 'settings.html' }, icon('fa-gear'), 'Settings'),
    h('a', { href: 'index.html' }, icon('fa-globe'), 'Public home page'),
    logoutBtn());
  const trigger = h('button', { type: 'button', 'aria-expanded': 'false', 'aria-controls': 'account-menu', 'aria-label': 'Account menu' }, avatar(user.name, 'avatar-sm'), icon('fa-chevron-down'));
  const setPanel = (open) => { panel.hidden = !open; trigger.setAttribute('aria-expanded', String(open)); };
  trigger.addEventListener('click', () => setPanel(panel.hidden));
  document.addEventListener('click', (e) => { if (!e.target.closest('.dropdown')) setPanel(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) { setPanel(false); trigger.focus(); } });

  const current = APP_LINKS.find(([href]) => isCurrent(href));
  const topbar = h('header', { class: 'topbar' },
    h('a', { href: 'dashboard.html', 'aria-label': 'Omoluabi dashboard' }, logo()),
    h('span', { class: 'crumb' }, current?.[1] || 'Omoluabi'),
    h('div', { class: 'row-wrap', style: 'gap:8px;flex-wrap:nowrap' },
      h('a', { class: 'btn btn-outline btn-sm', href: 'community.html#new-post' }, icon('fa-pen'), 'Post'),
      h('div', { class: 'dropdown' }, trigger, panel),
      menuBtn));

  const backdrop = h('div', { class: 'drawer-backdrop' });
  const set = (open) => {
    body.classList.toggle('drawer-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    main.inert = open;
    if (open) setTimeout(() => $('.side-nav a', sidebar)?.focus(), 260);
  };
  mobileToggle(menuBtn, set);
  backdrop.addEventListener('click', () => set(false));
  matchMedia('(min-width: 1001px)').addEventListener('change', () => set(false));

  body.classList.add('app');
  main.before(sidebar, backdrop, topbar);
  main.after(footer(), h('nav', { class: 'bottom-nav', 'aria-label': 'Quick navigation' }, BOTTOM_LINKS.map(([href, text, ic]) => link(href, icon(ic), text))));
}

function init() {
  applyAppearance(user?.prefs);
  const main = $('main');
  if (mode === 'member' && !user) {
    main.hidden = true;
    const next = location.pathname.split('/').pop() + location.hash;
    location.replace(`login.html?next=${encodeURIComponent(next)}`);
    return;
  }
  main.id = 'main';
  main.tabIndex = -1;
  if (mode !== 'bare') {
    if (user && (mode === 'member' || mode === 'auto')) appShell(main);
    else { main.before(publicHeader()); main.after(footer()); }
  }
  body.prepend(h('a', { class: 'skip-link', href: '#main' }, 'Skip to content'));
  $$('[data-legal]').forEach((el) => el.addEventListener('click', () => showLegal(el.dataset.legal)));
  $$('[data-guest-only]').forEach((el) => { el.hidden = Boolean(user); });
  $$('[data-member-only]').forEach((el) => { el.hidden = !user; });
  // Content rendered by scripts shifts anchors, so re-apply the hash once it exists.
  if (location.hash) addEventListener('load', () => document.getElementById(location.hash.slice(1))?.scrollIntoView());
}
init();
