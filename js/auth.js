/*
 * DEMO AUTHENTICATION ONLY.
 * Profiles live in this browser. Passwords are validated in the form and then discarded:
 * they are never stored, hashed or compared. Replace this module with a real identity
 * provider (the exported function names are the seam) before any production use.
 */
import { KEYS, DEMO_USER } from './config.js';
import { store } from './utils.js';

const DEFAULT_PREFS = {
  discoverable: true, showCity: true, showProfession: true,
  eventReminders: true, dailyProverb: true, communityHighlights: true,
  theme: 'light', largeText: false, reduceMotion: false,
};
const DEFAULT_STATE = { connections: [], businesses: [], events: [], interests: [], mentorships: [], likes: [], checklist: [], pledged: null };

const norm = (email) => String(email).trim().toLowerCase();
const users = () => store.get(KEYS.users, {});

function startSession(email, remember) {
  store.remove(KEYS.session);
  store.remove(KEYS.session, sessionStorage);
  store.set(KEYS.session, { email }, remember ? localStorage : sessionStorage);
}

export function currentUser() {
  const session = store.get(KEYS.session, null, sessionStorage) || store.get(KEYS.session);
  const user = session && users()[session.email];
  return user ? { ...user, prefs: { ...DEFAULT_PREFS, ...user.prefs } } : null;
}

export function register(profile, remember = true) {
  const email = norm(profile.email);
  const all = users();
  if (all[email]) return { ok: false, error: 'A demo profile with this email already exists. Try logging in.' };
  all[email] = {
    name: profile.name.trim(), email, country: profile.country, city: profile.city.trim(),
    profession: profile.profession || '', interests: profile.interests || [], bio: profile.bio || '',
    joined: Date.now(), prefs: {},
  };
  if (!store.set(KEYS.users, all)) return { ok: false, error: 'This browser is blocking storage, which the demo needs.' };
  startSession(email, remember);
  return { ok: true };
}

export function login(email, remember) {
  const key = norm(email);
  if (!users()[key]) return { ok: false, error: 'No demo profile found for this email on this device. Create one first.' };
  startSession(key, remember);
  return { ok: true };
}

/* One-click sample account for presentations. */
export function loginSample() {
  if (!users()[DEMO_USER.email]) return register(DEMO_USER, false);
  return login(DEMO_USER.email, false);
}

export function logout() {
  store.remove(KEYS.session);
  store.remove(KEYS.session, sessionStorage);
}

export function updateUser(changes) {
  const user = currentUser();
  if (!user) return false;
  const all = users();
  all[user.email] = { ...all[user.email], ...changes };
  return store.set(KEYS.users, all);
}

export const updatePrefs = (changes) => updateUser({ prefs: { ...currentUser()?.prefs, ...changes } });

export function deleteAccount() {
  const user = currentUser();
  if (!user) return;
  const all = users();
  delete all[user.email];
  store.set(KEYS.users, all);
  store.remove(KEYS.state + user.email);
  logout();
}

export function userState() {
  const user = currentUser();
  return { ...structuredClone(DEFAULT_STATE), ...(user ? store.get(KEYS.state + user.email, {}) : {}) };
}

export function setState(key, value) {
  const user = currentUser();
  if (!user) return false;
  return store.set(KEYS.state + user.email, { ...userState(), [key]: value });
}

/* Add or remove an id from a list in the user's state. Returns true if now present. */
export function toggleIn(key, id) {
  const list = userState()[key];
  const on = !list.includes(id);
  setState(key, on ? [...list, id] : list.filter((x) => x !== id));
  return on;
}

export function completion(user = currentUser()) {
  const checks = [['name', user.name], ['country', user.country], ['city', user.city], ['profession', user.profession], ['interests', user.interests?.length], ['bio', user.bio]];
  const missing = checks.filter(([, v]) => !v).map(([k]) => k);
  return { percent: Math.round(((checks.length - missing.length) / checks.length) * 100), missing };
}
