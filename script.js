

const add = () => {
const taskInput = document.getElementById("taskInput");

const task=taskInput.value;
taskInput.value=""

display(task)
console.log(task)
}

var counter = 1;

const display=(task)=>{
    const taskCont=document.getElementById("taskContainer");

    let taskId=`task${counter}`
    

//create elements
    let taskBody=document.createElement('div')
    let taskName=document.createElement('p')
    let deleteIcon=document.createElement('i')

  //unique
    taskBody.id=taskId
    //Assigning task
    taskName.textContent= task 

//adding class name
taskBody.classList=" w-full h-13 flex justify-between items-center px-2"
deleteIcon.classList="ri-delete-bin-line text-red-600"

//adding event listeners
deleteIcon.addEventListener("click", () => {
deleteTask(taskId)
})

taskName.addEventListener("click", () => {
   taskDone(taskId)
})


    taskBody.appendChild(taskName)
    taskBody.appendChild(deleteIcon)

    taskCont.appendChild(taskBody)

   counter++;
}

const deleteTask=(taskId) => {
    document.getElementById(taskId).remove();
}

const taskDone=(taskId)=>{
    const task=document.getElementById(taskId)
    const task_ptag=task.querySelector('p')

    task_ptag.classList.toggle("text-green-500")
    task_ptag.classList.toggle("line-through")
}
