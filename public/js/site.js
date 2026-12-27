const menu = document.querySelector('#menu-toggle');
const links = document.querySelector('#site-links');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  links.classList.toggle('open', open);
  if (open && menu.matches(':focus-visible')) {
    Array.from(links.children).find(link => link.offsetWidth)?.focus();
  }
}
menu.addEventListener('click', () => setMenu(!links.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.querySelector('#dismiss-notice').addEventListener('click', event => {
  event.currentTarget.closest('.notice').hidden = true;
  sessionStorage.setItem('noticeDismissed', 'yes');
});
if (sessionStorage.getItem('noticeDismissed')) document.querySelector('.notice').hidden = true;
