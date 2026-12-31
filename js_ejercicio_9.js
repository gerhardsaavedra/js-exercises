const itemButton = document.querySelector("#item-button");
const itemInput = document.querySelector("#item-input");
const list = document.querySelector("#list");
const clearButton = document.querySelector("#clear-completed");
let tasks = [];

function renderTasks() {
    list.textContent = "";
    for (const task of tasks) {
        const li = document.createElement("li");
        li.textContent = task.title;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;
            saveTasks();
        });
        li.append(checkbox);
        list.append(li);
    }
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

itemButton.addEventListener("click", () => {
    const itemText = itemInput.value;
    if (itemText === "") {
        return;
    }
    tasks.push({ title: itemText, completed: false });
    saveTasks();
    renderTasks();
    itemInput.value = "";
});

clearButton.addEventListener("click", () => {
    tasks = tasks.filter((task) => !task.completed);
    saveTasks();
    renderTasks();
});

const savedTasks = localStorage.getItem("tasks");

if (savedTasks !== null) {
    tasks = JSON.parse(savedTasks);
}

renderTasks();                                       
