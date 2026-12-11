
// 页面上没有对应元素时不做任何事，避免报错
const menuButton = document.querySelector('.menu-button');
const dropdown = document.getElementById('dropdown-menu');
if (menuButton && dropdown) {
  menuButton.addEventListener('click', () => {
    dropdown.classList.toggle('show');
  });
}
