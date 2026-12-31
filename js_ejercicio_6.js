const startButton = document.querySelector("#start-button");
const timeText = document.querySelector("#time");
const pauseButton = document.querySelector("#pause-button");
const resetButton = document.querySelector("#reset-button");
let seconds = 0;
let intervalId = null;

startButton.addEventListener("click", () => {
    if (intervalId !== null) {
        return;
    }
    intervalId = setInterval(() => {
        seconds = seconds + 1;
        formatTime();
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
    formatTime();
});

function formatTime() {
    const second = seconds % 60;
    const minute = Math.floor(seconds / 60) % 60;
    const hour = Math.floor(seconds / 3600);
    timeText.textContent = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:${String(second).padStart(2, "0")}`;
}
formatTime();
