let tasks = ["Học JS ", "Học Python", "Chơi game"];

const taskInput = document.querySelector("#taskInput");
const btnAdd = document.querySelector("#btnAdd");
const taskList = document.querySelector("#taskList");

function renderList() {
  taskList.innerHTML = "";

  tasks.forEach(function (task) {
    const li = document.createElement("li");
    li.textContent = task;
    taskList.appendChild(li);
  });
}

btnAdd.addEventListener("click", function () {
  const newTask = taskInput.value.trim();
  if (newTask === "") {
    alert("Vui lòng nhập tên công việc!");
    return;
  }
  tasks.push(newTask);
  renderList();
  taskInput.value = "";
  taskInput.focus();
});
renderList();
