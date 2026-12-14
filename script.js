
const humanPoint = document.querySelector(".human-point");
const computerPoint = document.querySelector(".comp-point");
const humanChoiceImage = document.querySelector(".human-image");
const computerImageChoice = document.querySelector(".comp-image");
const roundWinner = document.querySelector(".round-winner");
const roundCounter = document.querySelector(".count");
console.log(roundCounter);
const humanChoiceButtons = document.querySelectorAll(".play");
let count = 0;
let pointOfHuman = 0;
let pointOfComputer = 0;
// add event-listener on buttons

humanChoiceButtons.forEach((button) => {
    button.addEventListener("click", () => {
        // get and display the human choice
        let humanChoice = getHumanChoice(button);
        displayChoice(humanChoice,"human");

        // get and display the computer choice
        let computerChoice = getComputerChoice();
        displayChoice(computerChoice, "computer");
        
        // increment the score by 1 of the round winner
        findRoundWinner(humanChoice, computerChoice);

        count++;
        roundCounter.innerText = `Game Count: ${count}`

    });
});

// extract the clicked button text and return it
function getHumanChoice(choice){
    let selection = choice.innerText.toLowerCase();
    return selection;
}

// display the image based on the choice
function displayChoice(choice, role){
    let num;
    if (choice === "paper"){
        num = 0;
    }else if(choice === "scissor"){
        num = 1;
    }else if(choice === "rock"){
        num = 2;
    }
    if (role==="human"){
        humanChoiceImage.src = `images/${num}.jpeg`;
    }else if(role==="computer"){
        computerImageChoice.src = `images/${num}.jpeg`;
    }
    
}

// generate computer choice
function getComputerChoice(){
    const choices = ["rock", "paper", "scissor"];
    let choice = Math.floor(Math.random() * choices.length);
    return choices[choice];
}


function findRoundWinner(humanChoice,compChoice){
    if(humanChoice === "rock" && compChoice === "scissor" ||
        humanChoice === "paper" && compChoice === "rock" ||
        humanChoice === "scissor" && compChoice === "paper" 
    ){
        roundWinner.innerText = "YOU WON!"
        pointOfHuman++;
        humanPoint.innerText = pointOfHuman;

    }else if(humanChoice === "scissor" && compChoice === "rock" ||
        humanChoice === "rock" && compChoice === "paper" ||
        humanChoice === "paper" && compChoice === "scissor" ){
            roundWinner.innerText = "YOU LOSE!"
            pointOfComputer++;
            computerPoint.innerText = pointOfComputer;
    }else{
        roundWinner.innerText = "DRAW";
    }
}