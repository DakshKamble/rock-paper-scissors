function getComputerChoice() 
{
    let number = Math.random();

    if(number <= 0.3)
        return 'ROCK';
    else if(number > 0.3 && number <= 0.6)
        return 'PAPER';
    else if (number > 0.6 && number <= 0.9)
        return 'SCISSORS';
}

function getHumanChoice()   
{
    choice = prompt("Enter a Choice: ");
    return choice.toUpperCase();
}

function playRound(humanChoice, computerChoice) 
{
    if(humanChoice === "ROCK" && computerChoice === "PAPER")
        computerScore++;
    if(humanChoice === "ROCK" && computerChoice === "SCISSORS")
        humanScore++;
    if(humanChoice === "PAPER" && computerChoice === "ROCK")
        humanScore++;
    if(humanChoice === "PAPER" && computerChoice === "SCISSORS")
        computerScore++;
    if(humanChoice === "SCISSORS" && computerChoice === "ROCK")
        computerScore++;
    if(humanChoice === "SCISSORS" && computerChoice === "PAPER")
        humanScore++;

}

function playGame()
{
    for(let i = 0; i < 5; i++)
    {
        playRound(getHumanChoice(), getComputerChoice());
    }

    if(humanScore > computerScore)
        console.log("Human Wins!");
    else if(computerScore > humanScore)
        console.log("Computer Wins!");
    else
        console.logda("Tie!");
}

let humanScore = 0;
let computerScore = 0;

playGame();


