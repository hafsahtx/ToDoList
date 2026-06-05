import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import React from "react"
import trash from "./assets/delete_icon.png"

function App() {
  const [task,setTask] = React.useState([]);
  const [showForm, setShowForm] = React.useState(false);

  console.log("current state", task)
  function addTask(formData){ //add task to state
    const newTask = formData.get("task")
    setTask(prevTask => [...prevTask, {id: crypto.randomUUID(), text: newTask, completed:false}])
  }

  function TaskForm(){ //display form
    return(
      <form action={addTask}>
        <input 
          type="text"
          placeholder="e.g grocery shopping"
          aria-label="Add task"
          name="task" />
        <button>Add Task</button>
      </form>
    )
  }

  function toggleTask(id){
    setTask(prevTask=> prevTask.map(task=>{return id===task.id ? {...task, completed:!task.completed} : task}))
  }

  function removeTask(id){
    setTask(prevTask => {return prevTask.filter(task => task.id !== id)})
  }

  function TaskList(props){
    const taskListElement = props.tasklist.map(element=>(
      <div key={element.id} className="task-card" >
        <input 
          type="checkbox"
          name={element.id} 
          id={element.id} 
          value={element.text} 
          onChange={()=>toggleTask(element.id)} 
          checked = {element.completed}/>
        <label htmlFor={element.id}>{element.text}</label>
        <img src={trash} alt="delete icon" onClick={()=>removeTask(element.id)} />
      </div>
    ))

    return(
      <section>{taskListElement}</section>
    )
  }
  function AddToDo(){
    return (
      <button onClick={()=>setShowForm(true)}>Create Task</button>
    )
  }

   //conditional rendering of the form.
  return (
    <>
      <AddToDo />
      {showForm && <TaskForm />} 
      <TaskList tasklist={task}/>
    </>
    
  )
}

export default App
