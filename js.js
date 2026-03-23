const slides = document.querySelectorAll(".slide");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

let index = 0;

function showSlide(i) {
  slides.forEach(slide => slide.classList.remove("active"));
  slides[i].classList.add("active");
}

next.addEventListener("click", () => {
  index = (index + 1) % slides.length;
  showSlide(index);
});

prev.addEventListener("click", () => {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
});









const items = document.querySelectorAll(".contact-info p");
const status = document.querySelector(".status");

items.forEach(item => {
  item.addEventListener("click", () => {
    const text = item.getAttribute("data-copy");

    navigator.clipboard.writeText(text);

    status.textContent = "status: copied ✔";
    
    setTimeout(() => {
      status.textContent = "status: waiting...";
    }, 1500);
  });
});
