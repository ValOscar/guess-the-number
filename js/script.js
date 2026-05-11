'use strict';

//Helper and Utility methods
const displayMessage = function (msg) {
    document.querySelector(".message").textContent = msg;
}

const genSecretNum = function () {
    return Math.floor(Math.random() * (20 - 1 +1)) + 1;
}

//Variable declaration
let highScore = 0;
let score = 20;
let secretNumber = genSecretNum();

const checkNumber = function () {

    const guess = Number(document.querySelector(".guess").value);
    let win = false;

    if (!guess) {
        displayMessage("No number !");
    }
    else if (guess !== secretNumber) {
        displayMessage(guess > secretNumber ? "Too high !" : "Too low !");
        score--;
    }
    else if (guess === secretNumber) {
        displayMessage("Correct Number !");
        document.querySelector(".number").textContent = secretNumber;
        win = true;
    }

    if (score === 0) {
        window.alert("You lose! Try Again!");
        resetGame();
    }

    if (win) {
        document.querySelector("body").style.backgroundColor = "#60b347";
        document.querySelector(".number").style.width = "30rem";
        if (score > highScore) {
            highScore = score;
            document.querySelector(".highscore").textContent = highScore;
        }
    }

    document.querySelector(".score").textContent = score;
}

const resetGame = function () {
    document.querySelector(".number").textContent = "?";
    score = 20;
    document.querySelector(".score").textContent = score;
    document.querySelector(".guess").value = "";
    displayMessage("Start guessing...");
    secretNumber = genSecretNum();
    document.querySelector("body").style.backgroundColor = "#222";
    document.querySelector(".number").style.width = "15rem";
}

//Event listeners
document.querySelector(".check").addEventListener("click", checkNumber);
document.querySelector(".again").addEventListener("click", resetGame);