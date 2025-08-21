const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const main = document.getElementById("main");
const thankYou = document.getElementById("thankYou");

yesBtn.addEventListener("click", () => {
  // Hilangin pertanyaan
  main.style.display = "none";

  // Munculin Thank You
  thankYou.style.display = "block";

  // Bikin bunga jatuh
  for (let i = 0; i < 20; i++) {
    createFlower();
  }
});

// Fungsi bunga jatuh
function createFlower() {
  const flower = document.createElement("div");
  flower.classList.add("flower");
  flower.innerHTML = "🌸";
  flower.style.left = Math.random() * 100 + "vw";
  flower.style.animationDuration = 2 + Math.random() * 3 + "s";
  document.body.appendChild(flower);

  setTimeout(() => {
    flower.remove();
  }, 5000);
}

// Tombol No lari-lari
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - noBtn.clientWidth);
  const y = Math.random() * (window.innerHeight - noBtn.clientHeight);
  noBtn.style.position = "absolute";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
});
