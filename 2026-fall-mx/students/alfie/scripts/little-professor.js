let number1, number2, answer, score;
let question = 1;
let attempt = 1;
const TOTAL_QUESTIONS = 10;
const TOTAL_ATTEMPT = 3;
let math = "add";
let difficulty = "easy";


let i;
const audioElements = document.querySelectorAll("audio");



const audio = {
    error: null,
    success: null,
};
const clickSounds = [];
i = 0;
while (i < audioElements.length) {
    const audioElement = audioElements[i];
    const id = audioElement.id;

    if (id === "error") {
        audio.error = audioElement;
    } else if (id === "success") {
        audio.success = audioElement;
    } else {
        clickSounds.push(audioElement);
    }

    i++;
}

const allButtons = document.querySelectorAll("button");


const calcButtons = document.querySelectorAll(".buttons button");

const displayElements = document.querySelectorAll(".display span")
const display = makeObjectUsingList(displayElements);


console.log(".disply", display);

//find all elements of the bar
const sidebarElements = document.querySelectorAll(".sidebar-element");
const sidebar = makeObjectUsingList(sidebarElements);

console.log(".sidebar", sidebar);

//
//HELPER FUNCTION
//

function makeObjectUsingList(list) {
    const container = {};
    i = 0;
    while (i < list.length) {
        const item = list[i];
        container[item.id] = item;
        i++;
    }
    return container;
}


function hideAllDisplayElements() {
    i = 0;
    while (i < displayElements.length) {
        hide(displayElements[i]);
        i++;
    }
}

function disableCalcButtons() {
    i = 0;
    console.log(calcButtons);
    while (i < calcButtons.length) {
        calcButtons[i].disabled = true;
        i++;
    }
}

function randomInteger(low, high) {
    return Math.floor(low + Math.random() * (high - low + 1));
}

function hide(element) {
    element.classList.add("hide");

}

function show(element) {
    element.classList.remove("hide");
}

//
//EVENT LISTENERS
//

function playRandomClick() {
    const randomNumber = Math.floor(clickSounds.length * Math.random());
    const item = clickSounds[randomNumber];
    item.play();
}

//
//GAME MECHANICS
//

function startGame() {
    hide(sidebar.startForm);
    show(sidebar.nextForm);

    score = 0;
    sidebar.score.textContent = score;
    question = 1;
    hide(sidebar.win);

    nextQuestion();
}

function nextQuestion() {
    attempt = 1;
    sidebar.question.textContent = question;
    display.guess.textContent = "";
    hideAllDisplayElements();

    let low = 0;
    let high = 10;
    if (difficulty === "medium") {
        low = 10;
        high = 50;
    }
    if (difficulty === "hard") {
        low = 20;
        high = 100;
    }

    if (math === "add") {
        number1 = randomInteger(low, high);
        number2 = randomInteger(low, high);
        answer = number1 + number2;
    }

    display.number1.textContent = number1;
    display.number2.textContent = number2;
    display.answer.textContent = answer;

    show(display.number1);
    show(display[math]);
    show(display.number2);
    show(display.equal);
    show(display.guess);
}



function setup() {
    i = 0;
    while (i < allButtons.length) {
        let button = allButtons[i];
        button.addEventListener("click", playRandomClick);

        if (button.id === "startButton") {
            button.addEventListener("click", startGame);
        }

        i++
    }
    hideAllDisplayElements();
    disableCalcButtons();

    hide(sidebar.win);
    hide(sidebar.nextForm);
}
setup();