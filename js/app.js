let $ = document;
let addBtn = $.getElementById('addButton')
let ulAppend = $.getElementById('todoList')
let textInput = $.getElementById('itemInput')
let clearBtn = $.getElementById('clearButton')
let todoArry = []

function todosNew(){
    let nameTodo = textInput.value;
    let objectTodo = {
        id : todoArry.length + 1 ,
        name : nameTodo ,
        compelet : false
    }
    todoArry.push(objectTodo)
    localSave(todoArry);
    CreacteTodo(todoArry)
    textInput.value = '';
    textInput.focus()
    
}
function localSave(todoList){
    localStorage.setItem('todos' , JSON.stringify(todoList))
}
function DeleteLi(todosid){
    console.log(todosid);
    
}
function CreacteTodo(todoList){
    let liElem , labelElem , compeletElem , deleteElem;
    ulAppend.innerHTML = ''
    todoList.forEach(function(todo){
        liElem = $.createElement('li');
        liElem.classList.add('completed' , 'well')
        labelElem = $.createElement('label')
        labelElem.innerHTML = todo.name;
        compeletElem = $.createElement('button')
        compeletElem.innerText = 'Complete'
        compeletElem.classList.add('btn' , 'btn-success')
        compeletElem.setAttribute('onclick' , 'compeletElement(' + todo.id + ')')
        deleteElem = $.createElement('button')
        deleteElem.innerText = 'Delete';
        deleteElem.classList.add('btn' , 'btn-danger')
        deleteElem.setAttribute('onclick' , 'removeLi(' + todo.id + ')')
        liElem.append(labelElem , compeletElem , deleteElem);
        ulAppend.append(liElem);
        if(todo.compelet){
            liElem.className = "uncompleted well";
            compeletElem.innerText = 'UnComplete'
        }
    })
}
function compeletElement(todoCompelet){
    let todosLocal = JSON.parse(localStorage.getItem('todos'))
    todoArry = todosLocal;
    todoArry.forEach(function(todo){
        if(todo.id === todoCompelet){
            todo.compelet = !todo.compelet
        }
    })
    localSave(todoArry)
    CreacteTodo(todoArry)
}
function removeLi(todosId){
    let todosLocal = JSON.parse(localStorage.getItem('todos'))
    todoArry = todosLocal;
    let maintodoIndex = todoArry.findIndex(function(todo){
        return todo.id === todosId;
    })
    todoArry.splice(maintodoIndex , 1);
    localSave(todoArry)
    CreacteTodo(todoArry)
    
}

addBtn.addEventListener('click' , todosNew)
function getLocalStorage(){
    let todosLocal = JSON.parse(localStorage.getItem('todos'));
    if (todosLocal) {
        todoArry = todosLocal;
    }else{
        todoArry = [];
    }
    CreacteTodo(todoArry)
}
window.addEventListener('load' , getLocalStorage)
function clearTodos(){
    todoArry = []
    ulAppend.innerHTML = ''
    localStorage.removeItem('todos')
}
clearBtn.addEventListener('click' , clearTodos)
textInput.addEventListener('keydown' , function(event){
    if (event.key == 'Enter') {
        todosNew()
    }
})
