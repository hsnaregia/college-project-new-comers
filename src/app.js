import { getNextSlideIndex, getWrappedSlideIndex } from "./carousel-utils.mjs";

const exitButton = document.getElementById('exit');
const basijButton = document.getElementById('box_1');
const anjomanButton = document.getElementById('box_2');
const basijLinks = document.getElementById('box_media');
const anjomanLinks = document.getElementById('box_media2');
const socialButton = document.getElementById('social_btn');
const main = document.getElementById('main');
const modal = document.getElementById('modal');
const slides = ['vid1', 'vid2', 'vid3', 'vid4']
  .map((id) => document.getElementById(id))
  .filter(Boolean);
const nextButton = document.getElementById('next');
const backButton = document.getElementById('back');
let activeSlide = 0;

function setVisible(element, visible) {
  if (!element) return;
  element.classList.toggle('show', visible);
  element.classList.toggle('hide', !visible);
}

function showSlide(index) {
  if (!slides.length) return;
  activeSlide = getWrappedSlideIndex(index, slides.length);
  slides.forEach((slide, slideIndex) => {
    const active = slideIndex === activeSlide;
    slide.classList.toggle('activing', active);
    setVisible(slide, active);
    slide.setAttribute('aria-hidden', String(!active));
  });
}

function openModal() {
  setVisible(main, false);
  setVisible(modal, true);
  basijButton?.focus();
}

function closeModal() {
  setVisible(modal, false);
  setVisible(main, true);
  setVisible(basijButton, true);
  setVisible(anjomanButton, true);
  setVisible(basijLinks, false);
  setVisible(anjomanLinks, false);
  socialButton?.focus();
}

function makeKeyboardAccessible(element) {
  if (!element) return;
  element.setAttribute('role', 'button');
  element.tabIndex = 0;
  element.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      element.click();
    }
  });
}

makeKeyboardAccessible(socialButton);
makeKeyboardAccessible(exitButton);
makeKeyboardAccessible(nextButton);
makeKeyboardAccessible(backButton);
makeKeyboardAccessible(basijButton);
makeKeyboardAccessible(anjomanButton);

socialButton?.addEventListener('click', openModal);
exitButton?.addEventListener('click', closeModal);
basijButton?.addEventListener('click', () => {
  setVisible(basijButton, false);
  setVisible(basijLinks, true);
});
anjomanButton?.addEventListener('click', () => {
  setVisible(anjomanButton, false);
  setVisible(anjomanLinks, true);
});
nextButton?.addEventListener('click', () => showSlide(getNextSlideIndex(activeSlide, slides.length, 1)));
backButton?.addEventListener('click', () => showSlide(getNextSlideIndex(activeSlide, slides.length, -1)));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal?.classList.contains('show')) {
    closeModal();
  }
});

showSlide(0);
