// Get HTML elements
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const submitBtn = document.getElementById("submit-btn");

const totalTasks = document.getElementById("total-tasks");
const completedTasks = document.getElementById("completed-tasks");
const emptyMessage = document.getElementById("empty-message");

const filterButtons = document.querySelectorAll(".filter-btn");

// Store tasks in an array
let todos = JSON.parse(localStorage.getItem("todos")) || [];

let currentFilter = "all";
let editId = null;


// Save tasks to localStorage
function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}


// CREATE - Add a new task
todoForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const taskText = todoInput.value.trim();

    if (taskText === "") {
        return;
    }

    // UPDATE - If editing an existing task
    if (editId !== null) {

        todos = todos.map(function (todo) {
            if (todo.id === editId) {
                return { ...todo, text: taskText };
            }

            return todo;
        });

        editId = null;
        submitBtn.textContent = "Add Task";

    } else {

        // Create a new task object
        const newTodo = {
            id: Date.now(),
            text: taskText,
            completed: false
        };

        todos.push(newTodo);
    }

    saveTodos();
    renderTodos();

    todoInput.value = "";
});


// READ - Display tasks
function renderTodos() {

    todoList.innerHTML = "";

    // Filter tasks
    let filteredTodos = todos.filter(function (todo) {

        if (currentFilter === "active") {
            return !todo.completed;
        }

        if (currentFilter === "completed") {
            return todo.completed;
        }

        return true;
    });


    // Display empty message
    emptyMessage.style.display =
        filteredTodos.length === 0 ? "block" : "none";


    // Create task elements
    filteredTodos.forEach(function (todo) {

        const li = document.createElement("li");

        li.className = "todo-item";

        if (todo.completed) {
            li.classList.add("completed");
        }


        // Checkbox
        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;

        checkbox.addEventListener("change", function () {
            toggleComplete(todo.id);
        });


        // Task text
        const span = document.createElement("span");

        span.textContent = todo.text;


        // Edit button
        const editButton = document.createElement("button");

        editButton.textContent = "Edit";
        editButton.className = "edit-btn";

        editButton.addEventListener("click", function () {
            editTodo(todo.id);
        });


        // Delete button
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function () {
            deleteTodo(todo.id);
        });


        // Add elements to list
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(editButton);
        li.appendChild(deleteButton);

        todoList.appendChild(li);

    });


    // Update task counters
    totalTasks.textContent = todos.length;

    completedTasks.textContent =
        todos.filter(todo => todo.completed).length;

}


// UPDATE - Edit an existing task
function editTodo(id) {

    const todo = todos.find(function (todo) {
        return todo.id === id;
    });

    if (!todo) return;

    todoInput.value = todo.text;

    editId = id;

    submitBtn.textContent = "Update Task";

    todoInput.focus();
}


// UPDATE - Mark task as completed
function toggleComplete(id) {

    todos = todos.map(function (todo) {

        if (todo.id === id) {
            return {
                ...todo,
                completed: !todo.completed
            };
        }

        return todo;
    });

    saveTodos();
    renderTodos();
}


// DELETE - Remove a task
function deleteTodo(id) {

    todos = todos.filter(function (todo) {
        return todo.id !== id;
    });

    // Cancel editing if the deleted task was being edited
    if (editId === id) {
        editId = null;
        todoInput.value = "";
        submitBtn.textContent = "Add Task";
    }

    saveTodos();
    renderTodos();
}


// Filter tasks
filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        currentFilter = button.dataset.filter;

        // Update active filter button
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        renderTodos();
    });

});


// Initial display
renderTodos();