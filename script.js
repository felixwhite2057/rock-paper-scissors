// Variable declarations
// Choices stored as strings
let computerChoice;
let playerChoice;

// Score tracking
let computerScore = 0;
let playerScore = 0;

// Store the buttons in variables
const rockButton = document.querySelector("#rockBtn");
const paperButton = document.querySelector("#paperBtn");
const scissorsButton = document.querySelector("#scissorsBtn");

// Store the output elements in variables
const rockOutput = document.querySelector("#rockOutput");
const paperOutput = document.querySelector("#paperOutput");
const scissorsOutput = document.querySelector("#scissorsOutput");

// Store the result element in a variable
const resultOutput = document.querySelector("#result");

function getComputerChoice(choiceIndex) {
    switch(computerChoiceIndex) {
        case 0:
            return "rock";
        case 1:
            return "paper";
        case 2:
            return "scissors";
    }
}

function getPlayerChoice(choiceIndex) {
    switch(choiceIndex) {
        case 0:
            return "rock";
        case 1:
            return "paper";
        case 2:
            return "scissors";
    }
}

function playRound(playerChoiceIndex) {
    computerChoice = getComputerChoice(Math.floor(Math.random() * 3));
    playerChoice = getPlayerChoice(playerChoiceIndex);

    if (playerChoice === computerChoice) {
        alert(`The computer chose ${computerChoice}. You chose ${playerChoice}.`);
        alert("It's a tie!");
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        alert(`The computer chose ${computerChoice}. You chose ${playerChoice}.`);
        alert("You win!");
        playerScore++;
    } else {
        alert(`The computer chose ${computerChoice}. You chose ${playerChoice}.`);
        alert("Computer wins!");
        computerScore++;
    }
}

while (playerScore < 5 && computerScore < 5) {
    playRound();
}

if (playerScore === 5) {
    alert("Congratulations! You won the game!");
} else {
    alert("Computer won the game! Better luck next time.");
}