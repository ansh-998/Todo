let tasks = JSON.parse(localStorage.getItem("todoList")) || [];

function saveTasks() {
  localStorage.setItem("todoList", JSON.stringify(tasks));
}

function addTask() {
  const name = document.getElementById("taskName").value;
  const date = document.getElementById("taskDate").value;
  const priority = document.getElementById("taskPriority").value;

  if (!name || !date || !priority) {
    alert("All fields are required!");
    return;
  }

  const newTask = {
    name: name,
    date: date,
    priority: priority,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();

  document.getElementById("taskName").value = "";
  document.getElementById("taskDate").value = "";
  document.getElementById("taskPriority").value = "";
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function renderTasks() {
  const todayDiv = document.getElementById("todayTasks");
  const futureDiv = document.getElementById("futureTasks");
  const completedDiv = document.getElementById("completedTasks");

  todayDiv.innerHTML = "";
  futureDiv.innerHTML = "";
  completedDiv.innerHTML = "";

  const today = new Date().toISOString().split("T")[0];

  tasks.forEach((task, index) => {
    const taskDiv = document.createElement("div");
    taskDiv.className = "task";

    if (task.completed) {
      taskDiv.classList.add("completed");
    }

    taskDiv.innerHTML = `
      <span>${task.name} | ${task.date} | ${task.priority}</span>
      <div>
        <button onclick="toggleComplete(${index})">✔</button>
        <button onclick="deleteTask(${index})">🗑</button>
      </div>
    `;

    if (task.completed) {
      completedDiv.appendChild(taskDiv);
    } else if (task.date === today) {
      todayDiv.appendChild(taskDiv);
    } else {
      futureDiv.appendChild(taskDiv);
    }
  });
}

renderTasks();