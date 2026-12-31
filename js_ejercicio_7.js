const button = document.querySelector("#generate-button");
const text = document.querySelector("#password-text");
const characterNumber = document.querySelector("#length-input");

const characters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*";
const lengthText = characters.length;
function getRandomCharacter() {
    return Math.floor(Math.random() * lengthText);
}

button.addEventListener("click", () => {
    const passwordLength = Number(characterNumber.value);
    if (passwordLength < 4) {
        text.textContent = "Password must have at least 4 characters.";
        return;
    }
    let password = "";
    for (let i = 0; i < passwordLength; i++) {
        const number = getRandomCharacter();
        password += characters[number];
    }
    text.textContent = password;
});

