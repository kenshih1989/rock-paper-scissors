let humanScore = 0;
let computerScore = 0;
let roundsPlayed = 0;

function getComputerChoice() {
    let choice = Math.random();
    if (choice <= 0.33)
        return "rock";
    else if (choice <= 0.66)
        return "paper";
    else
        return "scissors";
}

function getHumanChoice(playerChoice) {

    if (playerChoice.toUpperCase() == "ROCK")
        return "rock";
    else if (playerChoice.toUpperCase() == "PAPER")
        return "paper";
    else if (playerChoice.toUpperCase() == "SCISSORS")
        return "scissors";

}

function playRound(computerSelection, humanSelection) {
    if (computerSelection == "rock" && humanSelection == "scissors") {
        console.log("You lose! Rock beats Scissors");
        computerScore += 1;
    }
    else if (computerSelection == "paper" && humanSelection == "rock") {
        console.log("You lose! Paper beats Rock");
        computerScore += 1;
    }
    else if (computerSelection == "scissors" && humanSelection == "paper") {
        console.log("You lose! Scissors beats Paper");
        computerScore += 1;
    } else if (computerSelection === humanSelection)
        console.log("Player and computer are having the same choice: " + computerSelection.charAt(0).toUpperCase() + computerSelection.slice(1).toLowerCase());
    else {
        console.log("You won! " + humanSelection.charAt(0).toUpperCase() + humanSelection.slice(1).toLowerCase() + " beats " + computerSelection.charAt(0).toUpperCase() + computerSelection.slice(1).toLowerCase())
        humanScore += 1;
    }

    console.log("Player score: " + humanScore);
    console.log("Computer score: " + computerScore);
    roundsPlayed += 1;

    if (roundsPlayed === 5) {
        alert("Game over! Final score: Player " + humanScore + " - Computer " + computerScore);
    }
}

const btnRock = document.querySelector('.rock');
const btnPaper = document.querySelector('.paper');
const btnScissors = document.querySelector('.scissors');

btnRock.addEventListener('click', () => {
    const computerSelection = getComputerChoice();
    const humanSelection = getHumanChoice("rock");
    playRound(computerSelection, humanSelection);
});

btnPaper.addEventListener('click', () => {
    const computerSelection = getComputerChoice();
    const humanSelection = getHumanChoice("paper");
    playRound(computerSelection, humanSelection);
});

btnScissors.addEventListener('click', () => {
    const computerSelection = getComputerChoice();
    const humanSelection = getHumanChoice("scissors");
    playRound(computerSelection, humanSelection);
});