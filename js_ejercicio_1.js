const button = document.querySelector("#change-color-button");

function getRandomNumber() {
    return Math.floor(Math.random() * 256);
}

function getRandomColor() {
    const red = getRandomNumber();
    const green = getRandomNumber();
    const blue = getRandomNumber();
    return `rgb(${red}, ${green}, ${blue})`;
}

button.addEventListener("click", () => {
    document.body.style.backgroundColor = getRandomColor();
});
