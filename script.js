let computerScore = 0;
let humanScore = 0;

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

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

function getHumanChoice (){
    let humanChoice = prompt("Rock, Paper or Scissors?");
    return humanChoice;
}

function playRound(humanSelection, computerSelection){
    if (humanSelection === computerSelection){
        alert("it's a draw, computer chose the same.");
    } else if (humanSelection === "rock" && computerSelection === "scissors"){
        humanScore++;
        alert("you won, computer chose scissors. Your Score: " + humanScore + " Computer Score: " + computerScore);
    } else if (humanSelection === "rock" && computerSelection === "paper"){
        computerScore++;
        alert("you lost, computer chose paper. Your Score: " + humanScore + " Computer Score: " + computerScore);
    } else if (humanSelection === "scissors" && computerSelection === "paper"){
        humanScore++;
        alert("you won, computer chose paper. Your Score: " + humanScore + " Computer Score: " + computerScore);
    } else if (humanSelection === "scissors" && computerSelection === "rock"){
        computerScore++;
        alert("you lost, computer chose rock. Your Score: " + humanScore + " Computer Score: " + computerScore);
    } else if (humanSelection === "paper" && computerSelection === "rock"){
        humanScore++;
        alert("you won, computer chose rock. Your Score: " + humanScore + " Computer Score: " + computerScore);
    } else if (humanSelection === "paper" && computerSelection === "scissors"){
        computerScore++;
        alert("you lost, computer chose scissors. Your Score: " + humanScore + " Computer Score: " + computerScore);
    }
}
