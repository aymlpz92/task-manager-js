let tasksOfTheDay = [
    {title: "Faire les courses", done: false},
    {title: "Nettoyer la maison", done: true},
    {title: "Planter le jardin", done: false},
];

// Tâches à ajouter à la liste
let task4 = {title: "Faire mon brief sur javascript", done: false};
let task5 = {title: "Promener le chien", done : true};

// Ajouter une ou plusieurs tâches à la liste
const addTask = (taskList, ...newTask) => {
    taskList.push(...newTask);
    return newTask;
}

// Supprimer une tâche selon son nom
const removeTask = (taskList, title) => {
    return taskList.filter((task) => task.title !== title);
}

// Modifier l'état d'une tâche
const toggleTaskStatus = (task) => {
     task.done = !task.done;
     return task;
}

// Afficher les tâches selon leur état
const showTasks = (taskList, status) => {
    return taskList.filter((task) => task.done === status);
}

addTask(tasksOfTheDay, task4, task5)
tasksOfTheDay = removeTask(tasksOfTheDay, "Faire les courses");
toggleTaskStatus(task4);
console.log(tasksOfTheDay);

console.log(showTasks(tasksOfTheDay, true));

