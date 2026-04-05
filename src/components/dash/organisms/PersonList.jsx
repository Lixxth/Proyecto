import PersonItem from "../moleculas/PersonItem";

export default function PersonList({ persons, onRemove }) {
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