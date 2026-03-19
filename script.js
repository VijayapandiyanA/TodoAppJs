
const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

let todos = JSON.parse(localStorage.getItem("todos")) || [];


function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function renderTodos() {
    todoList.innerHTML = "";

    todos.forEach((todo, index) => {
        const li = document.createElement("li");

        if (todo.isEditing) {
            const editInput = document.createElement("input");
            editInput.type = "text";
            editInput.value = todo.text;

            const saveBtn = document.createElement("button");
            saveBtn.textContent = "Save";

            saveBtn.addEventListener("click", () => {
                const updatedText = editInput.value.trim();
                if (updatedText === "") return;

                todos[index].text = updatedText;
                todos[index].isEditing = false;
                saveTodos();
                renderTodos();
            });

            li.appendChild(editInput);
            li.appendChild(saveBtn);

        } else {

            const span = document.createElement("span");
            span.textContent = todo.text;

            if (todo.completed) {
                span.classList.add("completed");
            }

            

            const editBtn = document.createElement("button");
            editBtn.textContent = "Edit";
            editBtn.classList.add("edit-btn");

            editBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                todos[index].isEditing = true;
                renderTodos();
            });

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "X";
            deleteBtn.classList.add("delete-btn");

            deleteBtn.addEventListener("click", (e) => {
              
                todos.splice(index, 1);
                saveTodos();
                renderTodos();
            });

            li.appendChild(span);
            li.appendChild(editBtn);
            li.appendChild(deleteBtn);
        }

        todoList.appendChild(li);
    });
}


addBtn.addEventListener("click", () => {
    const text = input.value.trim();
    if (text === "") return;

    todos.push({
        text: text,
        completed: false,
        isEditing: false
    });

    saveTodos();
    renderTodos();
    input.value = "";
});


renderTodos();













// span.addEventListener("click", () => {
            //     todos[index].completed = !todos[index].completed;
            //     saveTodos();
            //     renderTodos();
            // });

  // e.stopPropagation();

            