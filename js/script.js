const results = ["Bear", "Ninja", "Hunter"]
const choices = ["bear", "ninja", "hunter"]
let computerChoice
let playerChoice
let winner
let computerWins = 0
let playerWins = 0
let ties = 0


// Set result to invisible
document.getElementById("results").style.display = "none";


// Get computer choice and player Choice
document.getElementById("Bear").addEventListener('click', () => {
    playerChoice = "bear"
    computerChoice = choices[Math.floor(Math.random() * choices.length)];
    if (playerChoice === "bear" && computerChoice === "ninja") {
        winner = "player";
    }
    else if (playerChoice === "bear" && computerChoice === "hunter") {
        winner = "computer";
    }
    else if (playerChoice === "bear" && computerChoice === "bear") {
        winner = "tie";
    }
    playerChoice = results[choices.indexOf(playerChoice)]
    computerChoice = results[choices.indexOf(computerChoice)]
    switch (winner) {
        case "player":
            document.getElementById("winner").innerHTML = `You win!`;
            playerWins++
            break;
        case "computer":
            document.getElementById("winner").innerHTML = `The computer wins!`;
            computerWins++
            break;
        case "tie":
            document.getElementById("winner").innerHTML = `It's a tie!`;
            ties++
            break;
    }
    document.getElementById("results").style.display = "flex";
    document.getElementById("player").innerHTML = `You chose ${playerChoice}.`;
    document.getElementById("computer").innerHTML = `The computer chose ${computerChoice}`;
    document.getElementById("player-wins").innerHTML = `Your Wins: ${playerWins}`;
    document.getElementById("computer-wins").innerHTML = `Computer Wins: ${computerWins}`;
    document.getElementById("ties").innerHTML = `Ties: ${ties}`;
}
)

document.getElementById("Ninja").addEventListener('click', () => {
    playerChoice = "ninja"
    computerChoice = choices[Math.floor(Math.random() * choices.length)];
    if (playerChoice === "ninja" && computerChoice === "hunter") {
        winner = "player";
    }
    else if (playerChoice === "ninja" && computerChoice === "bear") {
        winner = "computer";
    }
    else if (playerChoice === "ninja" && computerChoice === "ninja") {
        winner = "tie";
    }
    playerChoice = results[choices.indexOf(playerChoice)]
    computerChoice = results[choices.indexOf(computerChoice)]
    switch (winner) {
        case "player":
            document.getElementById("winner").innerHTML = `You win!`;
            playerWins++
            break;
        case "computer":
            document.getElementById("winner").innerHTML = `The computer wins!`;
            computerWins++
            break;
        case "tie":
            document.getElementById("winner").innerHTML = `It's a Tie!`;
            ties++
            break;
    }
    document.getElementById("results").style.display = "flex";
    document.getElementById("player").innerHTML = `You chose ${playerChoice}.`;
    document.getElementById("computer").innerHTML = `The computer chose ${computerChoice}`;
    document.getElementById("player-wins").innerHTML = `Your Wins: ${playerWins}`;
    document.getElementById("computer-wins").innerHTML = `Computer Wins: ${computerWins}`;
    document.getElementById("ties").innerHTML = `Ties: ${ties}`;
}
)

document.getElementById("Hunter").addEventListener('click', () => {
    playerChoice = "hunter"
    computerChoice = choices[Math.floor(Math.random() * choices.length)];
    if (playerChoice === "hunter" && computerChoice === "bear") {
        winner = "player";
    }
    else if (playerChoice === "hunter" && computerChoice === "ninja") {
        winner = "computer";
    }
    else if (playerChoice === "hunter" && computerChoice === "hunter") {
        winner = "tie";
    }
    playerChoice = results[choices.indexOf(playerChoice)]
    computerChoice = results[choices.indexOf(computerChoice)]
    switch (winner) {
        case "player":
            document.getElementById("winner").innerHTML = `You win!`;
            playerWins++
            break;
        case "computer":
            document.getElementById("winner").innerHTML = `The computer wins!`;
            computerWins++
            break;
        case "tie":
            document.getElementById("winner").innerHTML = `It's a Tie!`;
            ties++
            break;
    }
    document.getElementById("results").style.display = "flex";
    document.getElementById("player").innerHTML = `You chose ${playerChoice}.`;
    document.getElementById("computer").innerHTML = `The computer chose ${computerChoice}`;
    document.getElementById("player-wins").innerHTML = `Your Wins: ${playerWins}`;
    document.getElementById("computer-wins").innerHTML = `Computer Wins: ${computerWins}`;
    document.getElementById("ties").innerHTML = `Ties: ${ties}`;
}
)
document.getElementById("play-again").addEventListener('click', () => {
    document.getElementById("results").style.display = "none";
}
)