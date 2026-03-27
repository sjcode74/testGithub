let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
    const userGuess = Number(document.getElementById("guessInput").value);
    const message = document.getElementById("message");
    const attemptsText = document.getElementById("attempts");

    attempts++;

    if (userGuess === randomNumber) {
        message.textContent = "🎉 Correct! You guessed the number!";
    } 
    else if (userGuess < randomNumber) {
        message.textContent = "📉 Too low! Try again.";
    } 
    else {
        message.textContent = "📈 Too high! Try again.";
    }

    attemptsText.textContent = "Attempts: " + attempts;
}