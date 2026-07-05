// Get the elements from the page
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const errorMsg = document.getElementById("errorMsg");
const remainingCount = document.getElementById("remainingCount");
const clearBtn = document.getElementById("clearBtn");

let tasks = [];

addBtn.addEventListener("click", addTask);

function addTask() {

    let text = taskInput.value.trim();

    if (text === "") {
        errorMsg.textContent = "Please type a task first";
        return;
    }

    
    if (tasks.map(t => t.text.toLowerCase()).includes(text.toLowerCase())) {
    errorMsg.textContent = "This task already exists!";
    return;
}

    errorMsg.textContent = "";

    let task = {
        text: text,
        done: false
    };

    tasks.push(task);

    taskInput.value = "";

    displayTasks();
}


function displayTasks() {

    taskList.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {

        let li = document.createElement("li");
        li.className = "task-item";

        if (tasks[i].done) {
            li.classList.add("done");
        }

        let span = document.createElement("span");
        span.className = "task-text";
        span.textContent = tasks[i].text;

        let doneButton = document.createElement("button");
        doneButton.textContent = "Done";
        doneButton.className = "done-btn";

        doneButton.addEventListener("click", function () {
            tasks[i].done = !tasks[i].done;
            displayTasks();
        });

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function () {
            tasks.splice(i, 1);
            displayTasks();
        });

        li.appendChild(span);
        li.appendChild(doneButton);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    }

    updateCounter();
}

function updateCounter() {

    let completed = 0;
    let remaining = 0;

    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].done) {
            completed++;
        } else {
            remaining++;
        }

    }

    remainingCount.textContent = remaining;

    document.getElementById("counter").innerHTML =
    `Tasks remaining: <span id="remainingCount">${remaining}</span> | ${completed} of ${tasks.length} tasks completed`;

}


clearBtn.addEventListener("click", function () {

    tasks = [];
    displayTasks();

});


let circles = document.querySelectorAll(".color-circle");

for (let i = 0; i < circles.length; i++) {

    circles[i].addEventListener("click", function () {

        document.body.style.backgroundColor = circles[i].dataset.color;

        for (let j = 0; j < circles.length; j++) {
            circles[j].classList.remove("active");
        }

        circles[i].classList.add("active");

    });

}