
let listaDeTareas = [];

let continuar = true;

while (continuar) {
  const tarea = prompt("Ingresa una nueva tarea:");

  if (tarea && tarea.trim() !== "") {
    listaDeTareas.push(tarea.trim());
  } else {
    alert("No ingresaste una tarea válida.");
  }

  continuar = confirm("¿Quieres agregar otra tarea?");
}


console.log("--- Lista de Tareas Pendientes ---");

for (let i = 0; i < listaDeTareas.length; i++) {
  console.log(`${i + 1}. ${listaDeTareas[i]}`);
}