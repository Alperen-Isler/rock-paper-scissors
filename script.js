let playerSymbol = document.querySelector("#player-choice");
let computerSymbol = document.querySelector("#computer-choice");
let rock = document.querySelector("#rock");
let paper = document.querySelector("#paper");
let scissors = document.querySelector("#scissors");
let winnerText = document.querySelector("#winner-text");
let scoreText = document.querySelector("#score");

let computerScore = 0;
let humanScore = 0;
let rounds;

function getRoundsAmount (){
    rounds = prompt("How many points are needed to win the round?", 5);
    if (rounds === "" || rounds === null){
        rounds = 5;
    }
}

function announceWinner() {
    if (humanScore > computerScore){
        setTimeout(() => {
        alert("You won the round! Congratulations!");
        }, 0);
    }else if (computerScore > humanScore){
        setTimeout(() => {
        alert("You lost the round! Try again!");
        }, 0);
    } else{
        setTimeout(() => {
        alert("Draw! Play again!");
        }, 0);
    }
    roundsPlayed = 0;
    setTimeout(() => {
    getRoundsAmount();
    }, 0);
    humanScore = 0;
    computerScore = 0;
    setTimeout(() => {
    scoreText.textContent = humanScore + " - " + computerScore;
    }, 0);
}

rock.addEventListener("click", function(){
    let computerChoice = getComputerChoice();
    playerSymbol.textContent = "🪨"; 
    if (computerChoice === "rock"){
        winnerText.textContent = "Draw!";
        computerSymbol.textContent = "🪨";
        scoreText.textContent = humanScore + " - " + computerScore;
    } else if (computerChoice === "paper"){
        winnerText.textContent = "You lose!";
        computerSymbol.textContent = "📃";
        computerScore++;
        scoreText.textContent = humanScore + " - " + computerScore;
    } else if (computerChoice === "scissors"){
        winnerText.textContent = "You win!";
        computerSymbol.textContent = "✌️";
        humanScore++;
        scoreText.textContent = humanScore + " - " + computerScore;
    }
    if (humanScore == rounds || computerScore == rounds){
        announceWinner();
    }
});

paper.addEventListener("click", function(){
    let computerChoice = getComputerChoice();
    playerSymbol.textContent = "📃";
    if (computerChoice === "rock"){
        winnerText.textContent = "You win!";
        computerSymbol.textContent = "🪨";
        humanScore++;
        scoreText.textContent = humanScore + " - " + computerScore;
    } else if (computerChoice === "paper"){
        winnerText.textContent = "Draw!";
        computerSymbol.textContent = "📃";
        scoreText.textContent = humanScore + " - " + computerScore;
    } else if (computerChoice === "scissors"){
        winnerText.textContent = "You lose!";
        computerSymbol.textContent = "✌️";
        computerScore++;
        scoreText.textContent = humanScore + " - " + computerScore;
    }
    if (humanScore == rounds || computerScore == rounds){
        announceWinner();
    }
});

scissors.addEventListener("click", function(){
    let computerChoice = getComputerChoice();
    playerSymbol.textContent = "✌️";
    if (computerChoice === "rock"){
        winnerText.textContent = "You lose!";
        computerSymbol.textContent = "🪨";
        computerScore++;
        scoreText.textContent = humanScore + " - " + computerScore;
    } else if (computerChoice === "paper"){
        winnerText.textContent = "You win!";
        computerSymbol.textContent = "📃";
        humanScore++;
        scoreText.textContent = humanScore + " - " + computerScore;
    } else if (computerChoice === "scissors"){
        winnerText.textContent = "Draw!";
        computerSymbol.textContent = "✌️";
        scoreText.textContent = humanScore + " - " + computerScore;
    }
    if (humanScore == rounds || computerScore == rounds){
        announceWinner();
    }
});

function getComputerChoice (){
    let computerChoice;
    let randomNumber = Math.floor(Math.random() * 3 + 1);
    switch(randomNumber){
        case 1:
            computerChoice = "rock";
            break;
        case 2:
            computerChoice = "paper";
            break;
        case 3:
            computerChoice = "scissors";
            break;
    }
    return computerChoice;
}

getRoundsAmount();

