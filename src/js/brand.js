let btnArrow = document.querySelector('.brand__button-arrow');
let logo = document.querySelectorAll('.brand__item--hidden');
let logo1120 = document.querySelectorAll('.brand__item--1120');
let mq = window.matchMedia("(min-width: 1120px)");


export function resize(width, item, view) {
  for (let i = 0; i < item.length; i++) {
    if(width.matches){
      item[i].classList.add(view);
    } else {
      item[i].classList.remove(view);
    }
  }
}

resize(mq, logo1120, 'brand__item--active1120');               // при загрузке
mq.addEventListener("change", () =>{ resize(mq, logo1120, 'brand__item--active1120') }); // при изменении ширины

export function press(btn, item, view) {
  if (btn.textContent === 'Показать все') {
    for (let i = 0; i < item.length; i++) {
      item[i].classList.add(view);
    }
    btn.textContent = 'Скрыть';
  } else {
    for (let i = 0; i < item.length; i++) {
      item[i].classList.remove(view);
    }
    btn.textContent = 'Показать все';
  }

}

btnArrow.addEventListener('click', () => { press(btnArrow, logo, 'brand__item--active') });
