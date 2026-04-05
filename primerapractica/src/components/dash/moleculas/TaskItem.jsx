import Button from "../atoms/Button";


export default function TaskItem({ task, onRemove, onToggle }) {
    return (
        <li className="task-item">
           
            <input 
                type="checkbox"  //checkbox rancio abajo esta el texto de la tarea  
                checked={task.completed}
                onChange={() => onToggle(task.id)}
                className="task-checkbox"
            />
            
            
            <span className={task.completed ? 'task-text completed' : 'task-text'}> 
                {task.text}
            </span> 
            
            
            <Button 
                variant="danger" 
                onClick={() => onRemove(task.id)}
            >
                eliminar tareas
            </Button>    
        </li>
    );
}
