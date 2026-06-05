import trash from "../assets/delete_icon.png"


export default function TaskItem({element, toggleTask, removeTask}){
    return(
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
    )
}