let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    let choice = Math.random();
    if (choice <=0.33)
        return "rock";
    else if (choice <=0.66)
        return "paper";
    else
        return "scissors";
}

function getHumanChoice() {
    let choice = prompt("Please choose one of the choice: rock, paper or scissors?");

    if (choice.toUpperCase() =="ROCK")
        return "rock";
    else if (choice.toUpperCase() =="PAPER")
        return "paper";
    else if (choice.toUpperCase() =="SCISSORS")
        return "scissors";
    else {
        console.log("Invalid input!");
        getHumanChoice();
    }
}

function playRound(computerSelection,humanSelection) {
    if (computerSelection == "rock" && humanSelection =="scissors") {
        console.log("You lose! Rock beats Scissors");
        computerScore +=1;
    }
    else if (computerSelection == "paper" && humanSelection =="rock") {
        console.log("You lose! Paper beats Rock");
        computerScore +=1;
    }
    else if (computerSelection == "scissors" && humanSelection =="paper") {
        console.log("You lose! Scissors beats Paper");
        computerScore +=1;
    } else if (computerSelection === humanSelection)
        console.log("Player and computer are having the same choice: "+ computerSelection.charAt(0).toUpperCase() + computerSelection.slice(1).toLowerCase());
    else {
        console.log("You won! "+humanSelection.charAt(0).toUpperCase()+humanSelection.slice(1).toLowerCase()+" beats "+computerSelection.charAt(0).toUpperCase() + computerSelection.slice(1).toLowerCase())
        humanScore+=1;
    } 
     
    console.log("Player score: " + humanScore);
    console.log("Computer score: " + computerScore);
}


for(i=1;i<=5;i++) {
    const computerSelection = getComputerChoice();
    const humanSelection = getHumanChoice();
    playRound(computerSelection,humanSelection);
}