const button = document.querySelector("#generate-button");
const text = document.querySelector("#password-text");
const characterNumber = document.querySelector("#length-input");

const characters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*";
let lengthText = characters.length;
function getRandomCharacter() {
    return Math.floor(Math.random() * lengthText);
}

button.addEventListener("click", () => {
    let passwordLengths = Number(characterNumber.value);
    if (passwordLengths < 4) {
        text.textContent = ("Password must have at least 4 characters.");
        return;
    } else {
        let password = "";
        for (let i = 0; i < passwordLengths; i++) {
            let number = getRandomCharacter();
            password += characters[number];
        }
        text.textContent = password;
    }
})

