
let todos =[]


const todo = document.querySelector("#to-do")
const todoinput = document.querySelector("#todo-input")
const todolist = document.querySelector("#todo-list")


todo .addEventListener('submit',(e) =>{
    e.preventDefault()
    const todovalue =todoinput.value
    todos.push(todovalue)
    console.log(todos)
    addtodo(todovalue)
    diw()
})

function diw(){
    todolist.innerHTML = ""
    todos.forEach(function (todo)  {
    const li = document.createElement("li")

    // li.textContent = todo
    // todolist.append(li)
    addtodo(todo)
})
}


function addtodo(todo){
    const li = document.createElement("li")
    li.textContent = todo
    todolist.append(li)
}


todolist .addEventListener('click',(e) =>{


    let btn = e.target.closest('button')
    let action = btn ?.dataset.action;
    let id = btn?.dataset?.id

    if(action ==="edit")
    
        {
            console.log("editing....")

        }

        if(action === "delete")
        {
            console.log("delete...")
        }
})
diw()