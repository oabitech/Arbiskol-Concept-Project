const todoList = [];

function addTodoList() {
 const inputElement = document.querySelector('.js-todo-input');

 const item = inputElement.value;
 
 todoList.push(item);
 console.log(todoList);

inputElement.value = '';

}