const phraseInput = document.querySelector("#phrase-input");
const wordNumber = document.querySelector("#word-number");
const characterNumber = document.querySelector("#character-number");

phraseInput.addEventListener("input", () => {
    const input = phraseInput.value;
    const words = input.split(/\s+/).filter((word) => word !== "");
    const textWord = words.length;
    const textCharacter = input.length;

    wordNumber.textContent = `Words: ${textWord}`;
    characterNumber.textContent = `Characters: ${textCharacter}`;
});
