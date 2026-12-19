//current date
let today = new Date();

//formatting date
let formattedDate = today.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
});


let dateElement = document.getElementById("current-date");


dateElement.textContent = formattedDate;



let addTaskBtn = document.getElementById("add-task");

let taskFormSection = document.getElementById("task-form-section");

let cancelTaskBtn = document.getElementById("cancel-task");




addTaskBtn.addEventListener("click", function() {

    taskFormSection.style.display = "block";

});




cancelTaskBtn.addEventListener("click", function() {

    taskFormSection.style.display = "none";

});

//Tasks


let tasks = [];


let taskForm = document.getElementById("task-form");



taskForm.addEventListener("submit", function(event) {


    event.preventDefault();


    // Collect input values

    let title = document.getElementById("task-title").value;

    let description = document.getElementById("task-description").value;

    let date = document.getElementById("task-date").value;

    let category = document.getElementById("task-category").value;

    let startTime = document.getElementById("start-time").value;

    let endTime = document.getElementById("end-time").value;

    let priority = document.getElementById("task-priority").value;


    // Create task object

    let newTask = {

        id: Date.now(),

        title: title,

        description: description,

        date: date,

        category: category,

        startTime: startTime,

        endTime: endTime,

        priority: priority,

        status: "Pending"

    };


    // Store task in array

    tasks.push(newTask);


    displayTasks();
    updateDashboard();




    taskForm.reset();



    taskFormSection.style.display = "none";

});



function displayTasks() {

  

    let taskList = document.getElementById("task-list");



    taskList.innerHTML = "";


  

    tasks.forEach(function(task) {

        

        let taskCard = document.createElement("div");

        taskCard.classList.add("task-card");



        taskCard.innerHTML = `

            <div class="task-info">

                <h3>${task.title}</h3>

                <p>${task.description}</p>

                <p>${task.date}</p>

                <p>${task.startTime} - ${task.endTime}</p>

                <p>Category: ${task.category}</p>

                <p>Priority: ${task.priority}</p>

                <p>Status: ${task.status}</p>

            </div>

            <div class="task-actions">

                <button class="complete-btn">
                    ${task.status === "Completed"
                        ? "Undo"
                        : "Complete"}
                </button>

                <button class="delete-btn">
                    Delete
                </button>

            </div>

        `;
        taskCard.querySelector(".complete-btn").addEventListener("click", function() {

                toggleTask(task.id);

            });

         taskCard.querySelector(".delete-btn")
            .addEventListener("click", function() {

                deleteTask(task.id);

            });

         if (task.status === "Completed") {
            taskCard.classList.add("completed");
        }

        taskList.appendChild(taskCard);

    });

}


function toggleTask(id) {

    let task = tasks.find(function(task) {
        return task.id === id;
    });

    if (task) {

        if (task.status === "Pending") {

            task.status = "Completed";

        } else {

            task.status = "Pending";

        }

    }

    displayTasks();

    updateDashboard();

}


function deleteTask(id) {

    let confirmation = confirm(
        "Are you sure you want to delete this task?"
    );

    if (confirmation) {

        tasks = tasks.filter(function(task) {
            return task.id !== id;
        });

        displayTasks();

        updateDashboard();

    }

}



function updateDashboard() {

    // Calculate total tasks
    let total = tasks.length;

    // Calculate completed tasks
    let completed = tasks.filter(function(task) {
        return task.status === "Completed";
    }).length;

    // Calculate pending tasks
    let pending = tasks.filter(function(task) {
        return task.status === "Pending";
    }).length;


    // Update HTML elements
    document.getElementById("total-count").textContent = total;

    document.getElementById("completed-count").textContent = completed;

    document.getElementById("pending-count").textContent = pending;


    // Calculate progress percentage
    let progress = total === 0
        ? 0
        : (completed / total) * 100;


    // Update progress bar
    document.getElementById("progress-fill").style.width = progress + "%";

    document.getElementById("progress-text").textContent =
        progress.toFixed(1) + "% Completed";

}



