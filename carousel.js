const carousels = document.querySelectorAll("[data-carousel]");

carousels.forEach((carousel) => {
  const slides = Array.from(carousel.querySelectorAll(".showcase-slide"));
  const progressItems = Array.from(carousel.querySelectorAll(".showcase-progress span"));
  const intervalMs = 5200;
  let activeIndex = 0;
  let timerId;

  const setActive = (index) => {
    activeIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === activeIndex);
    });

    progressItems.forEach((item, itemIndex) => {
      item.classList.toggle("is-active", itemIndex === activeIndex);
    });
  };

  const start = () => {
    timerId = window.setInterval(() => setActive(activeIndex + 1), intervalMs);
  };

  const stop = () => {
    window.clearInterval(timerId);
  };

  carousel.addEventListener("mouseenter", stop);
  carousel.addEventListener("mouseleave", start);
  carousel.addEventListener("focusin", stop);
  carousel.addEventListener("focusout", start);

  setActive(0);
  start();
});
