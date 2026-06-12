// The container that holds the grid itself.
const sketchContainer = document.querySelector(".sketch-container");

let isMouseDown = false;
let isColorRandom = false;

document.addEventListener("mousedown", () => {
  isMouseDown = true;
});

document.addEventListener("mouseup", () => {
  isMouseDown = false;
});

function generateRandomHex() {
  const digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "a", "b", "c", "d", "e", "f"];

  let hexCode = "#";

  while (hexCode.length < 7) {
    hexCode += digits[Math.round(Math.random() * digits.length)];
  }

  return hexCode;
}

function createGrid(num = 16) {
  const grid = document.createElement("div");
  grid.className = "grid";
  for (let i = 0; i < num; i++) {
    const gridRow = document.createElement("div");
    gridRow.className = "grid-row";

    for (let j = 0; j < num; j++) {
      const gridSquare = document.createElement("div");

      gridSquare.className = "grid-square";

      gridSquare.addEventListener("mouseover", () => {
        if (isMouseDown) {
          if (!isColorRandom) {
            gridSquare.style.backgroundColor = "#000000";
          } else {
            gridSquare.style.backgroundColor = generateRandomHex();
          }
        }
      });
      gridSquare.addEventListener("click", () => {
        if (isColorRandom) {
          gridSquare.style.backgroundColor = "#000000";
        } else {
          gridSquare.style.backgroundColor = generateRandomHex();
        }
      });
      gridRow.appendChild(gridSquare);
    }
    grid.appendChild(gridRow);
  }

  return grid;
}

function clearGrid() {
  const allGridSquares = document.querySelectorAll(".grid-square");
  for (let i = 0; i < allGridSquares.length; i++) {
    allGridSquares[i].style.backgroundColor = "#FFFFFF";
  }
}

sketchContainer.appendChild(createGrid());

const newBtn = document.querySelector("#new-grid");
const clearBtn = document.querySelector("#clear-grid");
const colorBtn = document.querySelector("#random-color");

newBtn.addEventListener("click", () => {
  const length = prompt("Size of new grid (X*X)?");
  if (length != null) {
    const currGrid = document.querySelector(".grid");
    currGrid.remove();
    sketchContainer.appendChild(createGrid(length));
  }
});

clearBtn.addEventListener("click", clearGrid);

colorBtn.addEventListener("click", () => {
  isColorRandom = !isColorRandom;
});
