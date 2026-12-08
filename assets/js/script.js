let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let taskForm = document.getElementById("taskForm");
let taskList = document.getElementById("taskList");
let editIndex = -1;
// Add and Update Task
taskForm.addEventListener("submit", function(e) {
    e.preventDefault();
    let title = document.getElementById("title").value;
    let description = document.getElementById("description").value;
    let date = document.getElementById("date").value;
    let priority = document.getElementById("priority").value;
    if (title == "" || date == "") {
        alert("Please enter title and due date");
        return;
    }
    let task = {
        title: title,
        description: description,
        date: date,
        priority: priority
    };
    if (editIndex == -1) {
        tasks.push(task);
    } else {
        tasks[editIndex] = task;
        editIndex = -1;
        document.getElementById("submitBtn").innerText = "Add Task";
    }
    localStorage.setItem("tasks", JSON.stringify(tasks));
    taskForm.reset();
    showTasks();
});
// Display Tasks
function showTasks() {
    taskList.innerHTML = "";
    let filter = document.getElementById("filter").value;
    let search = document.getElementById("search").value.toLowerCase();
    let count = 0;
    tasks.forEach(function(task, index) {
        if (filter != "all" && task.priority != filter) {
            return;
        }
        if (!task.title.toLowerCase().includes(search)) {
            return;
        }
        count++;
        taskList.innerHTML += `
            <div class="task">
                <h3>${task.title}</h3>
                <p>${task.description}</p>
                <p>Due Date: ${task.date}</p>
                <p>Priority: ${task.priority}</p>
                <button type="button" class="editBtn"
                    onclick="editTask(${index})">
                    Edit
                </button>
                <button type="button" class="deleteBtn"
                    onclick="deleteTask(${index})">
                    Delete
                </button>
            </div>
        `;
    });
    if (count == 0) {
        taskList.innerHTML = "<p>No tasks found!</p>";
    }
}
// Edit Task
function editTask(index) {
    document.getElementById("title").value = tasks[index].title;
    document.getElementById("description").value = tasks[index].description;
    document.getElementById("date").value = tasks[index].date;
    document.getElementById("priority").value = tasks[index].priority;
    editIndex = index;
    document.getElementById("submitBtn").innerText = "Update Task";
}
// Delete Task
function deleteTask(index) {
    if (confirm("Are you sure you want to delete this task?")) {
        tasks.splice(index, 1);
        localStorage.setItem("tasks", JSON.stringify(tasks));
        if (editIndex == index) {
            editIndex = -1;
            taskForm.reset();
            document.getElementById("submitBtn").innerText = "Add Task";
        } else if (editIndex > index) {
            editIndex--;
        }
        showTasks();
    }
}
// Filter Task
document.getElementById("filter").addEventListener("change", showTasks);
// Search Task
document.getElementById("search").addEventListener("input", showTasks);
// Save Tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
// Load Tasks
showTasks();