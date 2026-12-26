const button = document.querySelector("#counter-button");
const clicksText = document.querySelector(".number");

let counter = 0;

button.addEventListener("click", () => {
    counter += 1;
    clicksText.textContent = `Clicks: ${counter}`;
});
