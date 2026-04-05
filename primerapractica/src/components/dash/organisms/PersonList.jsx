import PersonItem from "../moleculas/PersonItem";

// Lista de personas con mensaje si no hay personas
export default function PersonList({ persons, onRemove }) {
    // Mensaje cuando no hay personas
    if (persons.length === 0) {
        return (
            <div className="empty-message">
                <p> No hay entrenadores de este tipo </p>
                <p>¡Agrega algunos entrenadores para empezar!</p>
            </div>
        );
    }

    return (
        <ul className="person-list">
            {persons.map((person) => (
                <PersonItem
                    key={person.id}
                    person={person}
                    onRemove={onRemove}
                />
            ))}
        </ul>
    );
}