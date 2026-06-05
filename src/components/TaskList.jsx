import TaskItem from "./TaskItem" 

export default function TaskList({taskList, toggleTask, removeTask}){
    const taskListElement = taskList.map(element=>(
        <TaskItem  
            key={element.id} 
            element={element}
            toggleTask={toggleTask}
            removeTask={removeTask}
            />
    ))

    return(
      <section>{taskListElement}</section>
    )
  }