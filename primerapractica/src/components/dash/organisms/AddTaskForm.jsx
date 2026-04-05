import { useState } from "react";
import Input from "../atoms/Input";
import Button from "../atoms/Button";

// Componente para agregar nuevas tareas
export default function AddTaskForm({ onAdd }) {
    const [taskText, setTaskText] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();     
        const clean = taskText.trim(); 
        if (!clean) return; // no hace nada siii esta vcio
        onAdd(clean); 
        setTaskText(""); // Limpia el input como decia el kira
    }

    return (
        <form className="add-task-form" onSubmit={handleSubmit}>
            <Input
               value={taskText}
                onChange={(e) => setTaskText(e.target.value)}
                placeholder="EJEMPLO sacar la basura.."
            />
            <Button type="submit">Agregar tareita</Button>
        </form>
    );
}
