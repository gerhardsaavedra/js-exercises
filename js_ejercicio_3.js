const input = document.querySelector("#item-input");
const button = document.querySelector("#item-button");
const list = document.querySelector("#list");


button.addEventListener("click", () => {
    const itemText = input.value;

    if (itemText === "") {
        return;
    }

    const listItem = document.createElement("li");
    listItem.textContent = itemText;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", () => {
        listItem.remove();
    });

    listItem.append(deleteButton);
    list.append(listItem);
    input.value = "";
});
