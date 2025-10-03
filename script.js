const btn = document.getElementById("trickyBtn");
const gameArea = document.querySelector(".game-area");

btn.addEventListener("mouseover", () => {
  let areaWidth = gameArea.clientWidth - btn.offsetWidth;
  let areaHeight = gameArea.clientHeight - btn.offsetHeight;

  let x = Math.random() * areaWidth;
  let y = Math.random() * areaHeight;

  btn.style.position = "absolute";
  btn.style.left = `${x}px`;
  btn.style.top = `${y}px`;
});

btn.addEventListener("click", () => {
  window.location.href = "poema.html";
});
