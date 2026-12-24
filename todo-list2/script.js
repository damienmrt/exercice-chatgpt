// se qu'on note dans l'input
const taskInput = document.getElementById("taskInput");
// le button qui ajoute l'element
const addTask = document.getElementById("addTask");
// l'element qui va se creer
const taskList = document.getElementById("taskList");

addTask.addEventListener("click", () => {
  if (taskInput.value.trim() === "") {
    return;
  }

  const li = document.createElement("li");
  li.textContent = taskInput.value;
  taskList.appendChild(li);

  taskInput.value = "";
});
