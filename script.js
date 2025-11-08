function playGame() {
  let humanScore = 0;
  let computerScore = 0;
  const obj = {
    rock: "scissors",
    paper: "rock",
    scissors: "paper",
  };

  for (let i = 0; i < 5; i++) {
    const hc = getHumanChoice().toLowerCase();
    const cc = getComputerChoice();
    console.log(`ROUND ${i + 1}`);
    if (hc === cc) {
      console.log(`human ${humanScore}: ${hc}, computer ${computerScore}: ${cc}, round result: draw`);
    } else if (cc === obj[hc]) {
      humanScore++;
      console.log(`human ${humanScore}: ${hc}, computer ${computerScore}: ${cc}, round result: human wins`);
    } else {
      computerScore++;
      console.log(`human ${humanScore}: ${hc}, computer ${computerScore}: ${cc}, round result: computer wins`);
    }
  }
  console.log(`Match result: Human: ${humanScore}, Computer: ${computerScore}`);
  console.log(humanScore == computerScore ? "DRAW" : humanScore > computerScore ? "HUMAN WINS" : "COMPUTER WINS");
}

function getComputerChoice() {
  return ["rock", "paper", "scissors"][Math.floor(Math.random() * 3)];
}

function getHumanChoice() {
  let choice = prompt("Choose one!");
  return choice;
}

playGame();
