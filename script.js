let computerScore = 0;
let humanScore = 0;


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
