let asideBtn = document.querySelector('.header__button');
let asideMenu = document.querySelector('.aside-menu-inner');
let closeBtn = document.querySelector('.header-aside-menu__button');
let overlay = document.querySelector('.overlay');

asideBtn.addEventListener('click', () => {
  asideMenu.classList.add('aside-menu-inner--active');
  document.body.classList.add('menu-open');
});

closeBtn.addEventListener('click', () => {
  asideMenu.classList.remove('aside-menu-inner--active');
  document.body.classList.remove('menu-open');
});

overlay.addEventListener('click', () => {
  document.body.classList.remove('menu-open');
  asideMenu.classList.remove('aside-menu-inner--active');
});

