let header_height = document.querySelector('.header').getBoundingClientRect().height
document.documentElement.style.setProperty('--headerHeight', `${header_height}px`)

let header = document.querySelector('.header'),
  menu = document.querySelector('.menu'),
  btnOpenMenu = document.querySelector(".header__btn-menu"),
  textOpen = btnOpenMenu.dataset.textOpen,
  textClose = btnOpenMenu.dataset.textClose
if(btnOpenMenu) {
  btnOpenMenu.addEventListener("click", () => {
    btnOpenMenu.classList.toggle("is_active");
    menu.classList.toggle("is_active");
    header.classList.toggle("is_active");
    document.querySelector('body').classList.toggle("is_overflow");
    btnOpenMenu.textContent = menu.classList.contains("is_active") ? textOpen : textClose;
  });
}
