function login() {
  fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: document.getElementById("email").value,
      password: document.getElementById("password").value
    })
  })
    .then(res => res.json())
    .then(data => {
      if (data.user) {
        localStorage.setItem("userId", data.user.id);
        window.location.href = "dashboard.html";
      } else {
        document.getElementById("msg").innerText = data.message;
      }
    });
}

function addTask() {
  const input = document.getElementById("taskInput");
  const title = input.value.trim();
  const userId = localStorage.getItem("userId");

  if (!title) {
    alert("Please enter a task");
    return;
  }

  fetch("http://localhost:5000/api/tasks/create", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, user_id: userId })
  })
    .then(res => res.json())
    .then(() => {
      input.value = "";
      loadTasks(); 
    });
}

function loadTasks() {
  const userId = localStorage.getItem("userId");
  if (!userId) return;

  fetch(`http://localhost:5000/api/tasks/user/${userId}`)
    .then(res => res.json())
    .then(tasks => {
      const taskList = document.getElementById("taskList");
      taskList.innerHTML = "";

      tasks.forEach(task => {
        const li = document.createElement("li");

        li.innerHTML = `
          <span>${task.title}</span>
          <div class="task-actions">
            <button onclick="updateTask(${task.id}, '${task.title.replace(/'/g, "\\'")}')">
              Update
            </button>
            <button onclick="deleteTask(${task.id})">
              Delete
            </button>
          </div>
        `;

        taskList.appendChild(li);
      });
    });
}

function deleteTask(id) {
  fetch(`http://localhost:5000/api/tasks/delete/${id}`, {
    method: "DELETE"
  }).then(() => loadTasks());
}

function updateTask(id, oldTitle) {
  const newTitle = prompt("Update task", oldTitle);
  if (!newTitle) return;

  fetch(`http://localhost:5000/api/tasks/update/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: newTitle })
  }).then(() => loadTasks());
}


document.addEventListener("DOMContentLoaded", () => {
  if (window.location.pathname.includes("dashboard")) {
    loadTasks();
  }
});

function logout() {
  localStorage.removeItem("userId");
  window.location.href = "index.html";
}
