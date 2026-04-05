import {useState} from "react";
import Title from "../atoms/Title";
import AddPersonForm from "../organisms/AddPersonForm";
import PersonList from "../organisms/PersonList";
import Button from "../atoms/Button";
import "../PersonManager.css";

export default function PersonManager() {
  // Estado de personas con id, nombre, tipo, teléfono y email
  const [persons, setPersons] = useState([
    {id: 1, name: 'María García', type: 'Fuego', phone: '555-0123', email: 'maria@email.com'},
    {id: 2, name: 'Carlos López', type: 'Planta', phone: '555-0456', email: 'carlos@email.com'},
    {id: 3, name: 'Prof. Martínez', type: 'Psíquico', phone: '555-0789', email: 'prof@email.com'}
  ]);

  // Estado del filtro (todos, familia, amigos, escuela, trabajo)
  const [filter, setFilter] = useState('todos');

  // Tipos disponibles
  const types = ['Fuego', 'Planta', 'Psíquico', 'Agua', 'Electrico'];

  // Agregar nueva persona
  const addPerson = (personData) => {
    const newPerson = {
      id: Date.now(),
      ...personData
    };
    setPersons((prev) => [...prev, newPerson]);
  };

  // Eliminar persona
  const removePerson = (id) => {
    setPersons((prev) => prev.filter((p) => p.id !== id));
  };

  // Filtrar personas según el filtro seleccionado
  const filteredPersons = persons.filter((p) => {
    if (filter === 'todos') return true;
    return p.type === filter;
  });

  // Contar personas por tipo
  const getCount = (type) => {
    if (type === 'todos') return persons.length;
    return persons.filter(p => p.type === type).length;
  };

  return (
    <div className="person-manager">
      <Title> Agregar Entrenador</Title>

      {/* Formulario para agregar personas */}
      <AddPersonForm onAdd={addPerson} types={types} />

      {/* Botones de filtro */}
      <div className="filter-buttons">
        <Button
          onClick={() => setFilter('todos')}
          variant={filter === 'todos' ? 'primary' : 'secondary'}
        >
          Todos ({getCount('todos')})
        </Button>
        {types.map(type => (
          <Button
            key={type}
            onClick={() => setFilter(type)}
            variant={filter === type ? 'primary' : 'secondary'}
          >
            {type} ({getCount(type)})
          </Button>
        ))}
      </div>

      {/* Lista de personas */}
      <PersonList
        persons={filteredPersons}
        onRemove={removePerson}
      />
    </div>
  );
}