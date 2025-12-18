let btn = document.querySelector('.gadgets__button-arrow');
let card = document.querySelectorAll('.gadgets__item--hidden');
let card1120 = document.querySelectorAll('.gadgets__item--1120');
let mq = window.matchMedia("(min-width: 1120px)");

import { resize } from './brand.js';
import { press } from './brand.js';

resize(mq, card1120, 'gadgets__item--active1120');               // при загрузке
mq.addEventListener("change", () =>{ resize(mq, card1120, 'gadgets__item--active1120') });

btn.addEventListener('click', () => { press(btn, card, 'gadgets__item--active') });
