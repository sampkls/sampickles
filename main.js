// Toggle mobile menu
const toggle = document.querySelector('.menu-toggle');
const navList = document.querySelector('.nav-list');
if(toggle){
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    navList.style.display = expanded ? 'none' : 'flex';
  });
}