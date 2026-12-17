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
