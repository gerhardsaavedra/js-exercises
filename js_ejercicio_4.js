const input = document.querySelector("#search-input");
const items = document.querySelectorAll("li");

input.addEventListener("input", () => {
    const searchText = input.value.toLowerCase();

    for (const item of items) {
        const itemText = item.textContent.toLowerCase();
        if (itemText.includes(searchText)) {
            item.hidden = false;
        } else {
            item.hidden = true;
        }
    }
});
