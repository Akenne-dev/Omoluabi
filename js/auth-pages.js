/* Login and signup forms (demo authentication). */
import { showLegal } from './navigation.js';
import { $, $$, h, icon, toast, openModal, fillSelect } from './utils.js';
import { register, login, loginSample, currentUser } from './auth.js';
import { COUNTRIES, CITIES, PROFESSIONS, INTERESTS } from './config.js';
import { logo } from './logo.js';

$$('[data-logo]').forEach((el) => el.append(logo(el.dataset.logo === 'light')));

/* Only same-site page names are accepted as a redirect target. */
const params = new URLSearchParams(location.search);
const nextParam = params.get('next') || '';
const next = /^[a-z-]+\.html(#[a-z-]+)?$/.test(nextParam) ? nextParam : 'dashboard.html';
$$('[data-keep-next]').forEach((a) => { if (nextParam) a.href += `?next=${encodeURIComponent(next)}`; });

const signedIn = currentUser();
if (signedIn) {
  $('#signed-in').hidden = false;
  $('#signed-in span').textContent = `You are already signed in as ${signedIn.name}. `;
}

const go = (message) => {
  toast(message);
  setTimeout(() => location.assign(next), 900);
};

$$('.toggle-pass').forEach((btn) => btn.addEventListener('click', () => {
  const input = document.getElementById(btn.getAttribute('aria-controls'));
  const show = input.type === 'password';
  input.type = show ? 'text' : 'password';
  btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
  btn.setAttribute('aria-pressed', String(show));
  btn.replaceChildren(icon(show ? 'fa-eye-slash' : 'fa-eye'));
}));

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

function setError(input, message) {
  const slot = document.getElementById(`${input.id}-error`);
  slot.textContent = message;
  input.setAttribute('aria-invalid', String(Boolean(message)));
}

/* Validates every rule, shows inline messages and focuses the first problem. */
function validate(form, rules) {
  let first = null;
  for (const [id, rule] of Object.entries(rules)) {
    const input = form.querySelector(`#${id}`);
    const message = rule(input);
    setError(input, message);
    if (message && !first) first = input;
  }
  first?.focus();
  return !first;
}

function liveClear(form) {
  form.addEventListener('input', (e) => {
    if (e.target.getAttribute('aria-invalid') === 'true') setError(e.target, '');
    $('#form-error').textContent = '';
  });
}

const signup = $('#signup-form');
if (signup) {
  fillSelect($('#country'), COUNTRIES, 'Select your country');
  fillSelect($('#profession'), PROFESSIONS, 'Prefer not to say');
  $('#city-list').replaceChildren(...CITIES.map((c) => h('option', { value: c })));
  $('#interests').append(...INTERESTS.map((i) => h('label', { class: 'chip' }, h('input', { type: 'checkbox', name: 'interests', value: i }), i)));
  $('#terms-link').addEventListener('click', () => showLegal('terms'));
  $('#privacy-link').addEventListener('click', () => showLegal('privacy'));
  liveClear(signup);

  signup.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = validate(signup, {
      name: (i) => (i.value.trim().length < 2 ? 'Enter your full name.' : ''),
      email: (i) => (!i.value.trim() ? 'Enter your email address.' : !emailOk(i.value) ? 'That email address does not look complete.' : ''),
      password: (i) => (i.value.length < 8 ? 'Use at least 8 characters.' : !/[a-z]/i.test(i.value) || !/\d/.test(i.value) ? 'Include at least one letter and one number.' : ''),
      confirm: (i) => (!i.value ? 'Confirm your password.' : i.value !== $('#password').value ? 'The passwords do not match.' : ''),
      country: (i) => (!i.value ? 'Choose your country of residence.' : ''),
      city: (i) => (i.value.trim().length < 2 ? 'Enter your city.' : ''),
      terms: (i) => (!i.checked ? 'Please agree to the terms to continue.' : ''),
    });
    if (!ok) return;
    const data = new FormData(signup);
    const result = register({
      name: data.get('name'), email: data.get('email'), country: data.get('country'), city: data.get('city'),
      profession: data.get('profession'), interests: data.getAll('interests'),
    });
    if (!result.ok) { $('#form-error').textContent = result.error; return; }
    $('#password').value = '';
    $('#confirm').value = '';
    $('button[type="submit"]', signup).disabled = true;
    go('Welcome to Omoluabi! Your demo profile is ready.');
  });
}

const loginForm = $('#login-form');
if (loginForm) {
  liveClear(loginForm);
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = validate(loginForm, {
      email: (i) => (!emailOk(i.value) ? 'Enter the email you registered with.' : ''),
      password: (i) => (i.value.length < 8 ? 'Enter a password of at least 8 characters.' : ''),
    });
    if (!ok) return;
    const result = login($('#email').value, $('#remember').checked);
    if (!result.ok) { $('#form-error').textContent = result.error; return; }
    $('#password').value = '';
    $('button[type="submit"]', loginForm).disabled = true;
    go('Signed in. Ẹ káàbọ̀!');
  });
  $('#sample-login').addEventListener('click', () => {
    const result = loginSample();
    if (result.ok) go('Signed in as David, our sample member.');
    else $('#form-error').textContent = result.error;
  });
  $('#forgot').addEventListener('click', () => openModal({
    title: 'Forgot your password?',
    body: [h('p', {}, 'In this demonstration, passwords are never saved, so there is nothing to reset. Enter the email you registered with and any password of 8 or more characters.'),
      h('p', { class: 'note' }, icon('fa-circle-info'), 'A production version would email a secure reset link.')],
  }));
}
