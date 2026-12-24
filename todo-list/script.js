// Texte dans l'input
const taskInput = document.getElementById("taskInput");
// button ajouter une tache
const addTask = document.getElementById("addTask");
// la ou on va mettre la nouvelle tache
const taskList = document.getElementById("taskList");

addTask.addEventListener("click", () => {
  if (taskInput.value === "") {
    return;
  }
  const li = document.createElement("li");
  li.textContent = taskInput.value;
  taskList.appendChild(li);
  taskInput.value = "";

  li.addEventListener("click", () => {
    li.classList.toggle("terminee");
  });
});
