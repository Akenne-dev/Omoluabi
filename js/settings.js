import { user as initial, applyAppearance, signOut } from './navigation.js';
import { $, $$, h, toast, openModal, fillSelect } from './utils.js';
import { currentUser, updateUser, updatePrefs, deleteAccount, userState } from './auth.js';
import { COUNTRIES, CITIES } from './config.js';

if (initial) {
  const user = currentUser();
  fillSelect($('#country'), COUNTRIES);
  $('#city-list').replaceChildren(...CITIES.map((c) => h('option', { value: c })));
  $('#name').value = user.name;
  $('#email').value = user.email;
  $('#country').value = user.country;
  $('#city').value = user.city;

  $('#info-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#name').value.trim();
    const city = $('#city').value.trim();
    const bad = name.length < 2 ? $('#name') : city.length < 2 ? $('#city') : null;
    $('#info-error').textContent = bad ? 'Name and city need at least 2 characters.' : '';
    if (bad) { bad.focus(); return; }
    if (!updateUser({ name, city, country: $('#country').value })) return;
    document.querySelectorAll('.side-user b').forEach((el) => { el.textContent = name; });
    toast('Personal information saved');
  });

  $$('[data-pref]').forEach((input) => {
    input.checked = Boolean(user.prefs[input.dataset.pref]);
    input.addEventListener('change', () => {
      if (!updatePrefs({ [input.dataset.pref]: input.checked })) return;
      applyAppearance();
      toast('Preference saved');
    });
  });

  $$('input[name="theme"]').forEach((radio) => {
    radio.checked = radio.value === user.prefs.theme;
    radio.addEventListener('change', () => { updatePrefs({ theme: radio.value }); applyAppearance(); toast('Appearance updated'); });
  });

  $('#export').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ profile: currentUser(), activity: userState() }, null, 2)], { type: 'application/json' });
    const a = h('a', { href: URL.createObjectURL(blob), download: 'omoluabi-demo-data.json' });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast('Your demo data was downloaded');
  });

  $('#logout').addEventListener('click', signOut);
  $('#delete').addEventListener('click', () => {
    openModal({
      title: 'Delete this demo profile?',
      body: [h('p', {}, 'Your profile, saved items, connections and checklist will be removed from this device. Community posts you wrote stay on the board.')],
      actions: [h('button', { class: 'btn btn-danger', type: 'button', onclick: () => { deleteAccount(); location.href = 'index.html'; } }, 'Delete profile')],
    });
  });
}
