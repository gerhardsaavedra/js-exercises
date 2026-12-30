const startButton = document.querySelector("#start-button");
const timeText = document.querySelector("#time");
const pauseButton = document.querySelector("#pause-button");
const resetButton = document.querySelector("#reset-button");
let seconds = 0;
let intervalId = null;

startButton.addEventListener("click", () => {
    if (intervalId != null) {
        return;
    }
    intervalId = setInterval(() => {
        seconds = seconds + 1;
        timeText.textContent = seconds;
    }, 1000);
});

pauseButton.addEventListener("click", () => {
    clearInterval(intervalId);
    intervalId = null;
});

resetButton.addEventListener("click", () => {
    clearInterval(intervalId);
    intervalId = null;
    seconds = 0;
    timeText.textContent = 0;
});
