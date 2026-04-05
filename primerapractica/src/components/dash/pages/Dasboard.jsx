import {useState} from "react";
import Title from "../atoms/Title";
import AddTaskForm from "../organisms/AddTaskForm";
import Button from "../atoms/Button";
import "../Dashboard.css";

export default function Dashboard() {
  // Estado de tareas está completada
  const [tasks, setTasks] = useState([
    {id: 1, text: 'Hacer tarea de React', completed: false},
    {id: 2, text: 'Estudiar JavaScript', completed: true}
  ]);
  
  // Estado del filtro I
  const [filter, setFilter] = useState('todas');

  
  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text: text,
      completed: false
    };
    setTasks((prev) => [...prev, newTask]);
  };

  
  const removeTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // Marcar como completada check
  const toggleTask = (id) => {
    setTasks((prev) => 
      prev.map((t) => t.id === id ? {...t, completed: !t.completed} : t)
    );
  };

  
  const filteredTasks = tasks.filter((t) => {
    if (filter === 'completadas') return t.completed;
    if (filter === 'pendientes') return !t.completed;
    return true; 
  });

  return (
    <div className="dashboard">
      <Title>Tareario</Title>
      
      <AddTaskForm onAdd={addTask} />

      <div className="filter-buttons">
        <Button 
          onClick={() => setFilter('todas')}
          variant={filter === 'todas' ? 'primary' : 'secondary'}
        >
          Todas ({tasks.length})
        </Button>
        <Button 
          onClick={() => setFilter('pendientes')}
          variant={filter === 'pendientes' ? 'primary' : 'secondary'}
        >
          Pendientes ({tasks.filter(t => !t.completed).length})
        </Button>
        <Button 
          onClick={() => setFilter('completadas')}
          variant={filter === 'completadas' ? 'primary' : 'secondary'}
        >
          Completadas ({tasks.filter(t => t.completed).length})
        </Button>
      </div>

      <TaskList 
        tasks={filteredTasks} 
        onRemove={removeTask}
        onToggle={toggleTask}
      />
    </div>
  );
}   
