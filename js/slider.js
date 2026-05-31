const slider = document.getElementById("slider");
const slides = document.querySelectorAll(".slide");
const dotsContainer = document.getElementById("dots");

let current = 0;
let autoPlay;

// Create dots
slides.forEach((_, index) => {
  const dot = document.createElement("button");

  dot.className = "w-3 h-3 rounded-full bg-red/40 transition-all duration-300";

  dot.addEventListener("click", () => {
    current = index;
    updateSlider();
    restartAuto();
  });

  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll("#dots button");

function updateSlider() {
  slider.style.transform = `translateX(-${current * 100}%)`;
  dots.forEach((dot, index) => {
    dot.className =
      index === current
        ? "w-10 h-3 rounded-full bg-red transition-all duration-300"
        : "w-3 h-3 rounded-full bg-red/40 transition-all duration-300";
  });
}

function nextSlide() {
  current = (current + 1) % slides.length;
  updateSlider();
}

function prevSlide() {
  current = (current - 1 + slides.length) % slides.length;
  updateSlider();
}

document.getElementById("next").addEventListener("click", () => {
  nextSlide();
  restartAuto();
});

document.getElementById("prev").addEventListener("click", () => {
  prevSlide();
  restartAuto();
});

// autoplay
function startAuto() {
  autoPlay = setInterval(nextSlide, 4000);
}

function restartAuto() {
  clearInterval(autoPlay);
  startAuto();
}

// resize fix
window.addEventListener("resize", updateSlider);

updateSlider();
startAuto();





