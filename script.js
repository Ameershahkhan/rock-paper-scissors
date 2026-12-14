
const humanPoint = document.querySelector(".human-point");
const computerPoint = document.querySelector(".comp-point");
const humanChoiceImage = document.querySelector(".human-image");
const computerImageChoice = document.querySelector(".comp-image");
const roundWinner = document.querySelector(".round-winner");
const roundCounter = document.querySelector(".count");
console.log(roundCounter);
const humanChoiceButtons = document.querySelectorAll(".play");
let count = 0;
// add event-listener on buttons

humanChoiceButtons.forEach((button) => {
    button.addEventListener("click", () => {
        // get and display the human choice
        let humanChoice = getHumanChoice(button);
        displayChoice(humanChoice,"human");

        // get and display the computer choice
        let computerChoice = getComputerChoice();
        displayChoice(computerChoice, "computer");
        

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