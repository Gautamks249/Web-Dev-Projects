const options = document.querySelectorAll(".options img");
const msg = document.querySelector("#msg");
const userScore = document.querySelector("#user-score");
const compScore = document.querySelector("#comp-score");
const resetBtn = document.querySelector("#reset-btn");

let usersc = 0;
let compsc = 0;

const choicesArray = ["rock", "paper", "scissors"];

options.forEach((option) => {
  option.addEventListener("click", () => {
    let userChoice = option.getAttribute("id");
    let compChoice = choicesArray[Math.floor(Math.random() * 3)];
    checkWinner(userChoice, compChoice);
  });
});

let checkWinner = (userChoice, compChoice) => {
  if (userChoice === compChoice) {
    msg.innerText = `It's a draw! You both choose ${userChoice}`;
    msg.style.backgroundColor = "#ef959d";
  } else if (
    (userChoice === "rock" && compChoice === "scissors") ||
    (userChoice === "paper" && compChoice === "rock") ||
    (userChoice === "scissors" && compChoice === "paper")
  ) {
    usersc++;
    userScore.innerText = usersc;
    msg.innerText = `You Win. ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "rgba(138, 255, 187, 0.87)";
  } else {
    compsc++;
    compScore.innerText = compsc;
    msg.innerText = `You Lose! ${compChoice} beats ${userChoice}`;
    msg.style.backgroundColor = "rgba(250, 6, 6, 0.83)";
  }
};

resetBtn.addEventListener("click", () => {
  usersc = 0;
  userScore.innerText = usersc;
  compsc = 0;
  compScore.innerText = compsc;
  msg.innerText = `Choose Your move`;
});

