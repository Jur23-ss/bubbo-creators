const menuBtn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');

// Tap the button: open or close the menu
menuBtn.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', isOpen);
});

// Tap a link: close the menu
menu.addEventListener('click', (event) => {
  if (event.target.tagName === 'A') {
    menu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', false);
  }
});
