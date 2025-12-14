document.addEventListener("DOMContentLoaded", () => {

  const slides = document.querySelectorAll(".slide");
  let currentSlide = 0;
  const slideInterval = 4000; // 4 seconds

  // Safety check (runs only if slider exists)
  if (!slides.length) return;

  // Show first slide
  slides[currentSlide].classList.add("active");

  function showNextSlide() {
    slides[currentSlide].classList.remove("active");
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add("active");
  }

  setInterval(showNextSlide, slideInterval);

});