function toggleMenu() {
  const menu = document.getElementById('menu');
  const burgerIcon = document.querySelector('.burger-icon');

  menu.classList.toggle('active');
  burgerIcon.classList.toggle('open');
}
