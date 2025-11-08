let humanScore = 0;
let computerScore = 0;

const human = getHumanChoice().toLowerCase();
const computer = getComputerChoice();

function playRound(hc, cc) {
  const obj = {
    rock: "scissors",
    paper: "rock",
    scissors: "paper",
  };
  if (hc === cc) {
    console.log(`human ${humanScore}: ${hc}, computer ${computerScore}: ${cc}, result: draw`);
  } else if (cc === obj[hc]) {
    humanScore++;
    console.log(`human ${humanScore}: ${hc}, computer ${computerScore}: ${cc}, result: human wins`);
  } else {
    computerScore++;
    console.log(`human ${humanScore}: ${hc}, computer ${computerScore}: ${cc}, result: computer wins`);
  }
}

function getComputerChoice() {
  return ["rock", "paper", "scissors"][Math.floor(Math.random() * 3)];
}

function getHumanChoice() {
  let choice = prompt("Choose one!");
  return choice;
}

playRound(human, computer);
