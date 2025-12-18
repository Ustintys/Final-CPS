let btn = document.querySelector('.button-arrow--text');
let tex = document.querySelector('.main__info-text2');
let tex2 = document.querySelector('.main__info-text--1120');


let container = document.querySelector('.info-container__inner');

btn.addEventListener('click', () => {
  let paragraph = container.querySelector('.toggle-text');

  if (paragraph) {
    // если уже есть — удаляем
    tex.classList.add('info__item--hidden');
    tex2.classList.add('main__info-text--1120');
    paragraph.remove();
    btn.textContent = 'Читать далее';
  } else {
    // если нет — создаём
    let p = document.createElement('p');
    tex.classList.remove('info__item--hidden');
    tex2.classList.remove('main__info-text--1120');
    p.className = 'toggle-text main__info-text';
    p.textContent = 'Мы осуществляем постоянные прямые поставки на более чем 700 предприятий' +
      ' страны с государственной и частной долей собственности: птицефабрики, СПК, фермерские ' +
      'хозяйства, комбинаты хлебопродуктов, молокозаводы, мясокомбинаты крупные и не очень торговые' +
      ' организации.';
    container.appendChild(p);
    btn.textContent = 'Скрыть';
  }
});
