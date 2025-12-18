let modalBtn = document.querySelector('.header__menu-link--modal-call');
let modalInner = document.querySelector('.modal-call');
let closeBtn = document.querySelector('.modal-call__button--close');
let overlay = document.querySelector('.overlay--modal-call');
let modalBtn2 = document.querySelector('.footer-aside-menu__link--modal-call');
let asideMenu = document.querySelector('.aside-menu-inner');


modalBtn.addEventListener('click', () => {
  modalInner.classList.add('modal-call__inner--active');
  document.body.classList.add('menu-open--modal-call');
});

modalBtn2.addEventListener('click', () => {
  modalInner.classList.add('modal-call__inner--active');
  document.body.classList.add('menu-open--modal-call');
  asideMenu.classList.remove('aside-menu-inner--active');
  document.body.classList.remove('menu-open');
});

closeBtn.addEventListener('click', () => {
  modalInner.classList.remove('modal-call__inner--active');
  document.body.classList.remove('menu-open--modal-call');
});

overlay.addEventListener('click', () => {
  document.body.classList.remove('menu-open--modal-call');
  modalInner.classList.remove('modal-call__inner--active');
});
