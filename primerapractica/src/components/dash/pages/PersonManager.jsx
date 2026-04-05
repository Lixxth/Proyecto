import {useState} from "react";
import Title from "../atoms/Title";
import AddPersonForm from "../organisms/AddPersonForm";
import PersonList from "../organisms/PersonList";
import Button from "../atoms/Button";
import "../PersonManager.css";

export default function PersonManager() {
  const [persons, setPersons] = useState([
    {id: 1, name: 'María García', type: 'Fuego', phone: '555-0123', email: 'maria@email.com'},
    {id: 2, name: 'Carlos López', type: 'Planta', phone: '555-0456', email: 'carlos@email.com'},
    {id: 3, name: 'Prof. Martínez', type: 'Psíquico', phone: '555-0789', email: 'prof@email.com'}
  ]);

  const [filter, setFilter] = useState('todos');

  // Tipos disponibles obvio los typos
  const types = ['Fuego', 'Planta', 'Psíquico', 'Agua', 'Electrico'];

  const addPerson = (personData) => {
    const newPerson = {
      id: Date.now(),
      ...personData
    };
    setPersons((prev) => [...prev, newPerson]);
  };

  const removePerson = (id) => {
    setPersons((prev) => prev.filter((p) => p.id !== id));
  };

  const filteredPersons = persons.filter((p) => {
    if (filter === 'todos') return true;
    return p.type === filter;
  });

  const getCount = (type) => {
    if (type === 'todos') return persons.length;
    return persons.filter(p => p.type === type).length;
  };

  return (
    <div className="person-manager">
      <Title> Agregar Entrenador</Title>

      <AddPersonForm onAdd={addPerson} types={types} />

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

      <PersonList
        persons={filteredPersons}
        onRemove={removePerson}
      />
    </div>
  );
}