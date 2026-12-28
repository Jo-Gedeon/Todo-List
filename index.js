const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("task-list");
const finishedListContainer = document.getElementById("finished-task-list");


function addTask() {
    const task = inputBox.value.trim();
    if (task === "") {
        return;
    }
    const li = document.createElement("li");
    li.innerHTML = `<input type="checkbox" onchange="toggleTask(event)" /> <span class="task-text">${task}</span> <button onclick="deleteTask(event)">Delete</button> <button onclick="editTask(event)">Edit</button>`;
    listContainer.appendChild(li);
    inputBox.value = "";
}

function deleteTask(event) {
    const li = event.target.parentElement;
    li.remove();
}

function editTask(event) {
    const newTask = prompt("Edit task");
    if (newTask === null || newTask === "") {
        return;
    }
    const li = event.target.parentElement;
    li.innerHTML = `<input type="checkbox" onchange="toggleTask(event)" /> <span class="task-text">${newTask}</span> <button onclick="deleteTask(event)">Delete</button> <button onclick="editTask(event)">Edit</button>`;
    li.classList.remove("checked")
}

function toggleTask(event) {
    const li = event.target.parentElement;
    if (event.target.checked) {
        li.classList.add("checked");
        finishedListContainer.appendChild(li);
        const editButton = li.querySelector("button[onclick^='editTask']");
        if (editButton) {
            editButton.remove();
        }
    } else {
        li.classList.remove("checked");
        listContainer.appendChild(li);
        const editButton = li.querySelector("button[onclick^='editTask']");
        if (!editButton) {
            li.insertAdjacentHTML("beforeend", `<button onclick="editTask(event)">Edit</button>`);
        }
    }
}