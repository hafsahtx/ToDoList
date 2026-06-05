export default function TaskForm(props){ //display form
    return(
      <form action={props.addTask}>
        <input 
          type="text"
          placeholder="e.g grocery shopping"
          aria-label="Add task"
          name="task" />
        <button>Add Task</button>
      </form>
    )
  }