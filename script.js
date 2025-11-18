


// Make Menu Clickable
  // JavaScript to CHECK!

const icon = document.querySelector('.menu-icon');
const menu = document.querySelector('.topnav');

icon.addEventListener('click', () => {
  menu.classList.toggle('show');
});

//*console log to confirm this event is firing

icon.addEventListener('click', () => {
  console.log("Icon clicked!");
  menu.classList.toggle('show');
});



