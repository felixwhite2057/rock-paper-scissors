// Variable declarations
// Choices stored as strings
let computerChoice;
let playerChoice;

// Score tracking
let computerScore = 0;
let playerScore = 0;

const computerScoreOutput = document.querySelector("#computerScore");
const playerScoreOutput = document.querySelector("#playerScore");

// Store the button elements in variables
const rockButton = document.querySelector("#rockBtn");
const paperButton = document.querySelector("#paperBtn");
const scissorsButton = document.querySelector("#scissorsBtn");

// Store the output elements in variables
const rockOutput = document.querySelector("#rockOutput");
const paperOutput = document.querySelector("#paperOutput");
const scissorsOutput = document.querySelector("#scissorsOutput");

const playerInput = document.querySelector("#userChoice");
const computerOutput = document.querySelector("#computerChoice");

// Store the result element in a variable
const resultOutput = document.querySelector("#result");

function getComputerChoice(choiceIndex) {
    switch(choiceIndex) {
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
        displayOutput();
        resultOutput.textContent = "It's a tie!";
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        displayOutput();
        resultOutput.textContent = "You win!";
        playerScore++;
    } else {
        displayOutput();
        resultOutput.textContent = "Computer wins!";
        computerScore++;
    }

    computerScoreOutput.textContent = computerScore;
    playerScoreOutput.textContent = playerScore;
}

function resetColors(rock, paper, scissors) {
    rock.style.backgroundColor = "white";
    rock.style.color = "black";
    paper.style.backgroundColor = "white";
    paper.style.color = "black";
    scissors.style.backgroundColor = "white";
    scissors.style.color = "black";
}

function displayOutput() {
    computerOutputDisplay();
    playerOutputDisplay();
}

function computerOutputDisplay() {
    resetColors(rockOutput, paperOutput, scissorsOutput);

    switch(computerChoice) {
        case "rock":
            rockOutput.style.backgroundColor = "black";
            rockOutput.style.color = "white";
            break;
        case "paper":
            paperOutput.style.backgroundColor = "black";
            paperOutput.style.color = "white";
            break;
        case "scissors":
            scissorsOutput.style.backgroundColor = "black";
            scissorsOutput.style.color = "white";
            break;
    }
}

function playerOutputDisplay() {
    resetColors(rockButton, paperButton, scissorsButton);

    switch(playerChoice) {
        case "rock":
            rockButton.style.backgroundColor = "black";
            rockButton.style.color = "white";
            break;
        case "paper":
            paperButton.style.backgroundColor = "black";
            paperButton.style.color = "white";
            break;
        case "scissors":
            scissorsButton.style.backgroundColor = "black";
            scissorsButton.style.color = "white";
            break;
    }
}

playerInput.addEventListener("click", (event) => {
    switch(event.target.id) {
        case "rockBtn":
            playRound(0);
            break;
        case "paperBtn":
            playRound(1);
            break;
        case "scissorsBtn":
            playRound(2);
            break;
    }
});