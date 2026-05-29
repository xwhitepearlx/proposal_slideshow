const slides = Array.from(document.querySelectorAll(".slide"));
const prevButton = document.getElementById("prevSlide");
const nextButton = document.getElementById("nextSlide");
const notesToggle = document.getElementById("notesToggle");
const counter = document.getElementById("slideCounter");

let currentSlide = 0;

function showSlide(index) {
  currentSlide = Math.max(0, Math.min(index, slides.length - 1));

  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("active", slideIndex === currentSlide);
  });

  counter.textContent = `${currentSlide + 1} / ${slides.length}`;
  prevButton.disabled = currentSlide === 0;
  nextButton.disabled = currentSlide === slides.length - 1;
  window.location.hash = `slide-${currentSlide + 1}`;
}

function slideFromHash() {
  const match = window.location.hash.match(/slide-(\d+)/);
  if (!match) {
    return 0;
  }

  return Number(match[1]) - 1;
}

prevButton.addEventListener("click", () => showSlide(currentSlide - 1));
nextButton.addEventListener("click", () => showSlide(currentSlide + 1));

notesToggle.addEventListener("click", () => {
  document.body.classList.toggle("show-notes");
  notesToggle.textContent = document.body.classList.contains("show-notes") ? "Hide Notes" : "Notes";
});

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") {
    event.preventDefault();
    showSlide(currentSlide + 1);
  }

  if (event.key === "ArrowLeft" || event.key === "PageUp") {
    event.preventDefault();
    showSlide(currentSlide - 1);
  }

  if (event.key.toLowerCase() === "n") {
    document.body.classList.toggle("show-notes");
    notesToggle.textContent = document.body.classList.contains("show-notes") ? "Hide Notes" : "Notes";
  }
});

window.addEventListener("hashchange", () => showSlide(slideFromHash()));

showSlide(slideFromHash());
