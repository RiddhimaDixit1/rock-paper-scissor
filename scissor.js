let Choice = document.querySelectorAll(".choice");
let userScore = 0;
let computerScore = 0;
let userScoreCount = document.querySelector("#user");
let computerScoreCount = document.querySelector("#computer");
Choice.forEach((choice) => {
  choice.addEventListener("click", () => {
    let userChoice = choice.getAttribute("id");
    let computerChoice = computer();
    if (userChoice === "rock" && computerChoice === "paper") {
      computerScore = computerScore + 1;
    } else if (userChoice === "paper" && computerChoice === "scissors") {
      computerScore = computerScore + 1;
    } else if (userChoice === "scissors" && computerChoice === "rock") {
      computerScore = computerScore + 1;
    } else if (userChoice === "rock" && computerChoice === "scissors") {
      userScore = userScore + 1;
    } else if (userChoice === "paper" && computerChoice === "rock") {
      userScore = userScore + 1;
    } else if (userChoice === "scissors" && computerChoice === "paper") {
      userScore = userScore + 1;
    } else {
      console.log("try again both chose", userChoice);
    }
    userScoreCount.innerText = userScore;
    computerScoreCount.innerText = computerScore;
  });
});
function computer() {
  let options = ["rock", "paper", "scissors"];
  const RandIdx = Math.floor(Math.random() * 3);
  let computerChoice = options[RandIdx];
  return computerChoice;
}
