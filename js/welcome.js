import { user } from './navigation.js';
import { $, $$, h, icon } from './utils.js';
import { userState, setState } from './auth.js';

const CHECKLIST = [
  ['Before you travel', [
    ['passport', 'Check your passport', 'Confirm it is valid and matches your other documents.'],
    ['entry', 'Confirm entry and visa requirements', 'Use only the official government website of your destination.'],
    ['docs', 'Gather key documents', 'Certificates, transcripts, references and medical records, with secure digital copies.'],
    ['stay', 'Arrange somewhere to stay first', 'Know where you will sleep for at least the first few weeks.'],
    ['budget', 'Plan a settling-in budget', 'Include deposit, transport, food, phone and an emergency buffer.'],
  ]],
  ['Your first weeks', [
    ['phone', 'Get a local phone number', 'You will need it for banking and appointments.'],
    ['bank', 'Open a bank account', 'Ask what identification and proof of address are accepted.'],
    ['number', 'Apply for the relevant tax or social number', 'See the official links for your country.'],
    ['health', 'Register for healthcare', 'Learn how to see a doctor before you need one.'],
    ['scam', 'Learn the common scams', 'Never pay for a home you have not verified.'],
  ]],
  ['Building your life', [
    ['people', 'Join a community group', 'Faith, sport, profession or hometown. Pick one and show up.'],
    ['food', 'Find a Nigerian or African grocery', 'Home food makes a hard week easier.'],
    ['work', 'Connect with a professional network', 'Look for your field’s association and local meet-ups.'],
    ['credit', 'Understand credit and savings', 'Learn how credit history works where you live.'],
    ['check', 'Check in on yourself', 'Homesickness is normal. Talk to someone you trust.'],
  ]],
];

const L = (title, url, text, ic) => ({ title, url, text, ic });
const COUNTRIES = {
  'United Kingdom': [
    L('Visas and immigration', 'https://www.gov.uk/browse/visas-immigration', 'GOV.UK: the official starting point.', 'fa-passport'),
    L('Prove your immigration status', 'https://www.gov.uk/evisa', 'GOV.UK: eVisa information.', 'fa-id-card'),
    L('Private renting', 'https://www.gov.uk/private-renting', 'GOV.UK: tenant rights and responsibilities.', 'fa-house'),
    L('National Insurance number', 'https://www.gov.uk/apply-national-insurance-number', 'GOV.UK: how to apply.', 'fa-hashtag'),
    L('Register with a GP', 'https://www.nhs.uk/nhs-services/gps/how-to-register-with-a-gp-surgery/', 'NHS: finding a doctor’s surgery.', 'fa-stethoscope'),
    L('International student advice', 'https://www.ukcisa.org.uk/', 'UKCISA: guidance for students (independent charity).', 'fa-graduation-cap'),
    L('Money guidance', 'https://www.moneyhelper.org.uk/', 'MoneyHelper: free, government-backed.', 'fa-sterling-sign'),
  ],
  'United States': [
    L('Immigration services', 'https://www.uscis.gov/', 'USCIS: the official agency.', 'fa-passport'),
    L('Study in the States', 'https://studyinthestates.dhs.gov/', 'DHS: information for international students.', 'fa-graduation-cap'),
    L('Social Security number', 'https://www.ssa.gov/number-card', 'Social Security Administration.', 'fa-hashtag'),
    L('Renting and housing help', 'https://www.usa.gov/housing-help', 'USA.gov: housing programmes and tenant help.', 'fa-house'),
    L('Health coverage', 'https://www.healthcare.gov/', 'HealthCare.gov: insurance marketplace.', 'fa-stethoscope'),
    L('Money guidance', 'https://www.consumerfinance.gov/', 'Consumer Financial Protection Bureau.', 'fa-dollar-sign'),
  ],
  Canada: [
    L('Immigration and citizenship', 'https://www.canada.ca/en/services/immigration-citizenship.html', 'Government of Canada.', 'fa-passport'),
    L('New immigrant services', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/settle-canada.html', 'Government of Canada: settling in.', 'fa-people-arrows'),
    L('Social Insurance Number', 'https://www.canada.ca/en/employment-social-development/services/sin.html', 'How to apply for a SIN.', 'fa-hashtag'),
    L('Health cards', 'https://www.canada.ca/en/health-canada/services/health-cards.html', 'Provincial and territorial health cover.', 'fa-stethoscope'),
    L('Money guidance', 'https://www.canada.ca/en/financial-consumer-agency.html', 'Financial Consumer Agency of Canada.', 'fa-piggy-bank'),
  ],
  Ireland: [
    L('Immigration service', 'https://www.irishimmigration.ie/', 'Official immigration information.', 'fa-passport'),
    L('Citizens Information', 'https://www.citizensinformation.ie/en/', 'Public service information on everyday life.', 'fa-circle-info'),
    L('PPS number', 'https://www.gov.ie/en/service/12e6de-get-a-personal-public-service-pps-number/', 'gov.ie: Personal Public Service number.', 'fa-hashtag'),
    L('Renting', 'https://www.rtb.ie/', 'Residential Tenancies Board.', 'fa-house'),
    L('Health services', 'https://www.hse.ie/', 'Health Service Executive.', 'fa-stethoscope'),
  ],
};

function progress() {
  const done = userState().checklist.length;
  const total = CHECKLIST.reduce((n, [, items]) => n + items.length, 0);
  $('#progress-text').textContent = `${done} of ${total} steps completed`;
  $('#progress-bar').style.width = `${(done / total) * 100}%`;
  $('#progress').setAttribute('aria-valuenow', Math.round((done / total) * 100));
}

function checklist() {
  const done = userState().checklist;
  $('#checklist').replaceChildren(...CHECKLIST.map(([title, items]) => h('section', { class: 'panel' },
    h('h3', {}, title),
    h('ul', { class: 'checklist' }, items.map(([id, label, text]) => h('li', {}, h('label', { class: 'check' },
      h('input', {
        type: 'checkbox', value: id, checked: done.includes(id),
        onchange: (e) => {
          const list = userState().checklist.filter((x) => x !== id);
          setState('checklist', e.target.checked ? [...list, id] : list);
          progress();
        },
      }),
      h('span', {}, h('b', {}, label), h('small', {}, text)))))))));
  progress();
}

function showCountry(name) {
  $$('#country-tabs button').forEach((b) => b.setAttribute('aria-pressed', String(b.textContent === name)));
  $('#country-title').textContent = `Official and trusted links: ${name}`;
  $('#links').replaceChildren(...COUNTRIES[name].map((l) => h('a', { class: 'res-link', href: l.url, target: '_blank', rel: 'noopener noreferrer' },
    icon(l.ic), h('div', {}, h('h4', {}, l.title, ' ', icon('fa-arrow-up-right-from-square'), h('span', { class: 'sr-only' }, '(opens in a new tab)')), h('p', { class: 'small muted' }, l.text)))));
}

if (user) {
  $('#country-tabs').replaceChildren(...Object.keys(COUNTRIES).map((c) => h('button', { type: 'button', class: 'chip', onclick: () => showCountry(c) }, c)));
  showCountry(COUNTRIES[user.country] ? user.country : 'United Kingdom');
  checklist();
  $('#reset-list').addEventListener('click', () => { setState('checklist', []); checklist(); });
}
