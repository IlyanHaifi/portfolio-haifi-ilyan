const grid = document.getElementById("grid");
const size = 3;
let cells = [];

function toggle(index) {
  [index,
   index - 1,
   index + 1,
   index - size,
   index + size].forEach(i => {
    if (cells[i]) {
      cells[i].classList.toggle("on");
    }
  });
}

for (let i = 0; i < size * size; i++) {
  const cell = document.createElement("div");
  cell.classList.add("cell");
  if (Math.random() > 0.5) cell.classList.add("on");

  cell.addEventListener("click", () => {
    toggle(i);
    checkWin();
  });

  cells.push(cell);
  grid.appendChild(cell);
}

function checkWin() {
  if (cells.every(c => !c.classList.contains("on"))) {
    alert("Bravo");
  }
}
