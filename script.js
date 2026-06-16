const scrollTopButton = document.querySelector('.scroll-top');

const updateScrollButton = () => {
  if (window.scrollY > 480) {
    scrollTopButton.classList.add('visible');
  } else {
    scrollTopButton.classList.remove('visible');
  }
};

window.addEventListener('scroll', updateScrollButton, { passive: true });

scrollTopButton.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

updateScrollButton();
