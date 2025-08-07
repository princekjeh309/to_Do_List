// Wait for the DOM to fully load
document.addEventListener('DOMContentLoaded', function () {
  const taskInput = document.getElementById("taskInput");
  const addBtn = document.getElementById("addBtn");
  const taskList = document.getElementById("taskList");

  // Function to add a task
  function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") {
      alert("Please enter a task!");
      return;
    }

    // Create <li> element
    const li = document.createElement("li");

    // Create span for task text
    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = taskText;

    // Toggle completion on click
    span.addEventListener("click", function () {
      li.classList.toggle("completed");
    });

    // Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";

    // Delete functionality
    deleteBtn.addEventListener("click", function () {
      li.remove();
    });

    // Append span and button to li
    li.appendChild(span);
    li.appendChild(deleteBtn);

    // Append li to taskList
    taskList.appendChild(li);

    // Clear input field
    taskInput.value = "";
  }

  // Add task on button click
  addBtn.addEventListener("click", addTask);

  // Add task on Enter key press
  taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      addTask();
    }
  });
});
