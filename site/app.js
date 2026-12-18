const langButton = document.querySelector('#language');
const languages = document.querySelector('#langs');
const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
const translations = [...document.querySelectorAll('[data-en]')].map(el => [el, el.innerHTML]);
const koreanTitle = document.title;

function changeLanguage(language) {
  const english = language === 'en';
  document.documentElement.lang = english ? 'en' : 'ko';
  document.title = english ? 'BlockShell — Your terminal, in Minecraft' : koreanTitle;
  for (const [el, ko] of translations) {
    if (english) el.textContent = el.dataset.en;
    else el.innerHTML = ko;
  }
  langButton.querySelector('span').textContent = english ? 'EN' : 'KO';
  langButton.setAttribute('aria-label', english ? 'EN · Language' : 'KO · 언어 선택');
  menu.setAttribute('aria-label', english ? 'Menu' : '메뉴');
  for (const button of languages.children)
    button.setAttribute('aria-pressed', String(button.dataset.lang === document.documentElement.lang));
}

function panels(which) {
  languages.hidden = which !== 'languages';
  nav.classList.toggle('open', which === 'nav');
  langButton.setAttribute('aria-expanded', String(!languages.hidden));
  menu.setAttribute('aria-expanded', String(which === 'nav'));
}

langButton.setAttribute('aria-controls', 'langs');
langButton.addEventListener('click', () => panels(languages.hidden ? 'languages' : null));
menu.addEventListener('click', () => panels(nav.classList.contains('open') ? null : 'nav'));
languages.addEventListener('click', event => {
  const lang = event.target.dataset.lang;
  if (!lang) return;
  changeLanguage(lang);
  try { localStorage.setItem('language', lang); } catch {}
  panels(null);
  langButton.focus();
});
document.addEventListener('click', event => {
  if (!event.target.closest('#language, #langs, .menu')) panels(null);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (!languages.hidden) langButton.focus();
  else if (nav.classList.contains('open')) menu.focus();
  panels(null);
});
let initial = 'ko';
try { initial = localStorage.getItem('language') || initial; } catch {}
changeLanguage(initial);
panels(null);

const download = document.querySelector('#download');
const game = download.querySelector('#gameVersion');
const all = download.querySelector('#allVersions');
const builds = [...download.querySelectorAll('input[name="release"]')];
const fileLinks = new Map([...document.querySelectorAll('[data-build]')].map(a => [a.dataset.build, a.href]));
download.querySelector('#fabricDownload').href = document.querySelector('#install a[href*="/fabric-api/"]').href;

function updateDownload() {
  const legacySupported = game.value === '26.4';
  all.closest('label').hidden = !legacySupported;
  if (!legacySupported) all.checked = false;
  for (const input of builds.slice(1)) {
    input.disabled = !all.checked;
    input.closest('label').hidden = input.disabled;
  }
  if (!all.checked) builds[0].checked = true;
  const version = builds.find(input => input.checked).value;
  const file = fileLinks.get(version);
  download.querySelector('#getJar').href = file;
  download.querySelector('#notes').href = file.replace('/download/', '/tag/').replace('/BlockShell.jar', '');
  download.querySelector('#selectedBuild').textContent = version;
  for (const input of builds) {
    input.nextElementSibling.querySelector('small').dataset.compat = ' · ' + game.value + ' · Fabric';
  }
}

for (const link of document.querySelectorAll('[data-build]')) {
  link.setAttribute('aria-haspopup', 'dialog');
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !download.showModal) return;
    event.preventDefault();
    all.checked = link.dataset.build !== builds[0].value;
    if (all.checked) game.value = '26.4';
    builds.find(input => input.value === link.dataset.build).checked = true;
    updateDownload();
    download.showModal();
  });
}
download.addEventListener('change', updateDownload);
download.querySelector('#closeDownload').addEventListener('click', () => download.close());
download.addEventListener('click', event => {
  if (event.target !== download) return;
  const box = download.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)
    download.close();
});
