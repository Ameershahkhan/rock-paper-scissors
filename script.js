
const humanPoint = document.querySelector(".human-point");
const computerPoint = document.querySelector(".comp-point");
const humanChoiceImage = document.querySelector(".human-image");
const computerImageChoice = document.querySelector(".comp-image");
const roundWinner = document.querySelector(".round-winner");
const roundCounter = document.querySelector(".count");
const humanChoiceButtons = document.querySelectorAll(".play");

// add event-listener on buttons

humanChoiceButtons.forEach((button) => {
    button.addEventListener("click", () => {
        // get and display the human choice
        let humanChoice = getHumanChoice(button);
        displayHumanChoice(humanChoice);
    });
});

// extract the clicked button text and return it
function getHumanChoice(choice){
    let selection = choice.innerText.toLowerCase();
    return selection;
}

// display the image based on the choice
function displayHumanChoice(choice){
    let num;
    if (choice === "paper"){
        num = 0;
    }else if(choice === "scissor"){
        num = 1;
    }else if(choice === "rock"){
        num = 2;
    }
    humanChoiceImage.src = `images/${num}.jpeg`;
}