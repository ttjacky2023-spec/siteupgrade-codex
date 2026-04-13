const updateHeaderState = () => {
  document.body.classList.toggle("menu-scrolled", window.scrollY > 24);
};

const reviewSlides = Array.from(document.querySelectorAll(".review-slide"));
const reviewDots = Array.from(document.querySelectorAll(".review-dots span"));
let reviewIndex = 0;

const showReview = (index) => {
  reviewSlides.forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === index);
  });

  reviewDots.forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === index);
  });
};

if (reviewSlides.length > 1) {
  window.setInterval(() => {
    reviewIndex = (reviewIndex + 1) % reviewSlides.length;
    showReview(reviewIndex);
  }, 5000);
}

window.addEventListener("scroll", updateHeaderState, { passive: true });
window.addEventListener("load", updateHeaderState);

updateHeaderState();
