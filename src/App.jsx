import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import React from "react"
import TaskList from './components/TaskList'
import TaskForm from './components/TaskForm'
import AddTask from './components/AddTask'

function App() {
  const [task,setTask] = React.useState([]);
  const [showForm, setShowForm] = React.useState(false);

  function onCreateClick(){
      setShowForm(true);
  }

  function addTask(formData){ //add task to state
    const newTask = formData.get("task")
    setTask(prevTask => [...prevTask, {id: crypto.randomUUID(), text: newTask, completed:false}])
  }

  function toggleTask(id){ //toggle complete in state
    setTask(prevTask=> prevTask.map(task=>{return id===task.id ? {...task, completed:!task.completed} : task}))
  }

  function removeTask(id){
    setTask(prevTask => {return prevTask.filter(task => task.id !== id)})
  }


  return (
    <>
      <AddTask onCreateClick={onCreateClick}/>
      {showForm && <TaskForm addTask={addTask}/>} 
      <TaskList 
        taskList={task}
        toggleTask={toggleTask}
        removeTask={removeTask}/>
    </>
    
  )
}

export default App
