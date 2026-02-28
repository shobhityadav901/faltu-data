let slides = document.querySelectorAll(".slide");
let i = 0;

setInterval(() => {
  slides[i].classList.remove("active");
  i = (i + 1) % slides.length;
  slides[i].classList.add("active");
}, 3000);

let hindi = false;

function toggleLang() {
  hindi = !hindi;
  document.querySelectorAll("[data-en]").forEach(el => {
    el.innerText = hindi ? el.dataset.hi : el.dataset.en;
  });
}
