const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let y = 200;
let velocity = 0;
const gravity = 0.5;
const radius = 20;

canvas.addEventListener("click", () => {
  velocity = -8;
});

function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  velocity += gravity;
  y += velocity;

  if (y + radius > canvas.height) {
    y = canvas.height - radius;
    velocity *= -0.7;
  }

  ctx.beginPath();
  ctx.arc(300, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = "white";
  ctx.fill();

  requestAnimationFrame(update);
}

update();
