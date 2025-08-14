if (window.matchMedia('(max-width:640px)').matches) {
  let lastScrollY = window.scrollY,
    ticking = false,
    buttonAction = document.querySelector('.button__action');

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
          buttonAction.classList.remove('is_hidden');
        } else {
          buttonAction.classList.add('is_hidden');
        }
        lastScrollY = currentScrollY;
        ticking = false;
      });
      ticking = true;
    }
  });
}


