let newBtn = document.querySelector(".new-btn");
let resetBtn = document.querySelector(".reset-btn");
let boxes = document.querySelectorAll(".box");
let turnO = true;
let count = 0;
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";
      box.disabled = true;
      turnO = false;
      box.style.color = "white";
      box.style.backgroundColor = "black";
      count++;
      checkWinner();
    } else {
      box.innerText = "X";
      box.disabled = true;
      turnO = true;
      box.style.color = "red";
      box.style.backgroundColor = "yellow";
      count++;
      checkWinner();
    }
  });
});

const checkWinner = () => {
  let hasWin = false;
  for (let pattern of winPatterns) {
    pos1 = boxes[pattern[0]].innerText;
    pos2 = boxes[pattern[1]].innerText;
    pos3 = boxes[pattern[2]].innerText;

    if (
      pos1 != "" &&
      pos2 != "" &&
      pos3 != "" &&
      pos1 === pos2 &&
      pos2 === pos3
    ) {
      hasWin = true;
      console.log(`Winner ${pos1}`);
      showWinner(pos1);
      return;
    } else if (count === 9) {
      msgContainer.classList.remove("hide");
      msg.innerText = `Game Draw!`;
    }
  }
};

let showWinner = (winner) => {
  msgContainer.classList.remove("hide");
  msg.innerText = `Congratulations! ${winner} Won`;
  for (let box of boxes) {
    box.disabled = true;
  }
};

const newGame = () => {
  for (let box of boxes) {
    turnO = true;
    box.disabled = false;
    box.innerText = "";
    msgContainer.classList.add("hide");
    box.style.backgroundColor = "white";
  }
};

newBtn.addEventListener("click", newGame);
resetBtn.addEventListener("click", newGame);
