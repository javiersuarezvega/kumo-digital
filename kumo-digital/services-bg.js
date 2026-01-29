/* ================= FRASE ROTADORA ================= */

const words = [
  "Experiencias Digitales",
  "Productos Tecnológicos",
  "Soluciones a Medida"
];

let index = 0;
const rotator = document.querySelector(".rotator");

function rotateText() {
  rotator.style.opacity = 0;

  setTimeout(() => {
    rotator.textContent = words[index];
    rotator.style.opacity = 1;
    index = (index + 1) % words.length;
  }, 300);
}

setInterval(rotateText, 2500);
rotateText();

/* ================= HEADER SCROLL ================= */

let lastScroll = 0;
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  const current = window.pageYOffset;

  if (current > lastScroll && current > 120) {
    header.classList.add("hide");
  } else {
    header.classList.remove("hide");
  }

  lastScroll = current;
});
