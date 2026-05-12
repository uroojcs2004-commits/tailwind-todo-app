const userInput = document.querySelector(".userInput")
const addBtn = document.querySelector(".addBtn")
const tasksBox = document.querySelector(".tasksBox")

const clearCompleted = document.querySelector(".completed")

const personal = document.querySelector(".personal")
const professional = document.querySelector(".professional")

let currentCategory = "personal"

// Personal Tab
personal.addEventListener("click", () => {
    currentCategory = "personal"
    activeTab(personal)
    filterTasks("personal")
})

// Professional Tab
professional.addEventListener("click", () => {
    currentCategory = "professional"
    activeTab(professional)
    filterTasks("professional")
})

// Active Tab Style
function activeTab(tab) {

    personal.classList.remove("text-black", "border-b-4")
    professional.classList.remove("text-black", "border-b-4")

    tab.classList.add("text-black", "border-b-4")
}

// Filter Tasks
function filterTasks(category){

    document.querySelectorAll(".task").forEach((task) => {

        if(task.dataset.category === category){
            task.classList.remove("hidden")
        }
        else{
            task.classList.add("hidden")
        }

    })
}

// Save Tasks
function saveTasks() {

    let allTasks = []

    document.querySelectorAll(".taskItem").forEach((task) => {

        let label = task.querySelector("label")
        let checkbox = task.querySelector("input")

        allTasks.push({
            text: label.innerText,
            completed: checkbox.checked,
            category: task.dataset.category
        })
    })

    localStorage.setItem("tasks", JSON.stringify(allTasks))
}

// Create Task
function createTask(taskText, completed = false, category = currentCategory) {

    let newTask = document.createElement("div")

    newTask.classList.add(
        "task",
        "taskItem",
        "flex",
        "items-center",
        "justify-between",
        "w-[945px]",
        "h-[88px]",
        "border-b-1",
        "border-[#76B7CD]"
    )

    // category save
    newTask.dataset.category = category

    newTask.innerHTML = `
    <div class="flex items-center gap-3">

        <input 
        type="checkbox"
        class="w-[25px] h-[25px] rounded-full border-4 border-[#D98326] appearance-none cursor-pointer">

        <label class="text-[32px]">${taskText}</label>

    </div>

    <img class="w-[15px] h-[20px] cursor-pointer deleteBtn" src="./images/Vector.png">
    `

    let checkbox = newTask.querySelector("input")
    let label = newTask.querySelector("label")

    checkbox.checked = completed

    if (completed) {
        checkbox.classList.add("bg-[#D98326]")
        label.classList.add(
            "line-through",
            "text-gray-400",
            "opacity-50"
        )
    }

    tasksBox.append(newTask)
}

// Load Tasks
function loadTasks() {

    let savedTasks = JSON.parse(localStorage.getItem("tasks")) || []

    savedTasks.forEach((task) => {

        createTask(
            task.text,
            task.completed,
            task.category
        )
    })

    // page load pe personal show
    filterTasks("personal")
}

loadTasks()

// Enter Key
userInput.addEventListener("keydown", (e) => {

    if(e.key === "Enter"){
        addBtn.click()
    }
})

// Add Task
addBtn.addEventListener("click", () => {

    let task = userInput.value.trim()

    if(task === ""){
        userInput.placeholder = "Please enter a task"
        return
    }

    createTask(task)

    saveTasks()

    userInput.value = ""
})

// Complete Task
tasksBox.addEventListener("change", (e) => {

    if(e.target.type === "checkbox") {

        e.target.classList.toggle("bg-[#D98326]")

        let label = e.target.nextElementSibling

        label.classList.toggle("line-through")
        label.classList.toggle("text-gray-400")
        label.classList.toggle("opacity-50")

        saveTasks()
    }
})

// Delete Task
tasksBox.addEventListener("click", (e) => {

    if(e.target.classList.contains("deleteBtn")) {

        e.target.parentElement.remove()

        saveTasks()
    }
})

// Clear Completed
clearCompleted.addEventListener("click", () => {

    document.querySelectorAll(".taskItem").forEach((task) => {

        let checkbox = task.querySelector("input")

        if(checkbox.checked) {
            task.remove()
        }
    })

    saveTasks()
})