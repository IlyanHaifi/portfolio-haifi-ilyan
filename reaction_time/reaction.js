const game = document.getElementById("game");
const stats = document.getElementById("stats");
const restartBtn = document.getElementById("restart");

let score, time, timer;

function startGame() {
  // reset
  score = 0;
  time = 30;
  game.innerHTML = "";
  restartBtn.hidden = true;
  stats.textContent = `Score : 0 | Temps : 30`;

  spawnTarget();

  timer = setInterval(() => {
    time--;
    stats.textContent = `Score : ${score} | Temps : ${time}`;

    if (time <= 0) {
      endGame();
    }
  }, 1000);
}

function spawnTarget() {
  const target = document.createElement("div");
  target.classList.add("target");

  const x = Math.random() * (game.clientWidth - 40);
  const y = Math.random() * (game.clientHeight - 40);

  target.style.left = `${x}px`;
  target.style.top = `${y}px`;

  target.addEventListener("click", () => {
    score++;
    target.remove();
    spawnTarget();
  });

  game.appendChild(target);
}

function endGame() {
  clearInterval(timer);
  game.innerHTML = `<h2>Score final : ${score}</h2>`;
  restartBtn.hidden = false;
}

restartBtn.addEventListener("click", startGame);

// lancement initial
startGame();
