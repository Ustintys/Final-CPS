let modalBtn = document.querySelector('.header__menu-link--modal-feedback');
let modalInner = document.querySelector('.modal-feedback');
let closeBtn = document.querySelector('.modal-feedback__button--close');
let overlay = document.querySelector('.overlay--modal-feedback');
let modalBtn2 = document.querySelector('.footer-aside-menu__link--modal-feedback');
let asideMenu = document.querySelector('.aside-menu-inner');


modalBtn.addEventListener('click', () => {
  modalInner.classList.add('modal-feedback__inner--active');
  document.body.classList.add('menu-open--modal-feedback');
});

modalBtn2.addEventListener('click', () => {
  modalInner.classList.add('modal-feedback__inner--active');
  document.body.classList.add('menu-open--modal-feedback');
  asideMenu.classList.remove('aside-menu-inner--active');
  document.body.classList.remove('menu-open');
});

closeBtn.addEventListener('click', () => {
  modalInner.classList.remove('modal-feedback__inner--active');
  document.body.classList.remove('menu-open--modal-feedback');
});

overlay.addEventListener('click', () => {
  document.body.classList.remove('menu-open--modal-feedback');
  modalInner.classList.remove('modal-feedback__inner--active');
});
