import Button from "../atoms/Button";

// Componente individual de una persona (estilo Pokédex)
export default function PersonItem({ person, onRemove }) {
    // Función para obtener el emoji según el tipo
    const getTypeEmoji = (type) => {
        const emojis = {
            'Fuego': '',
            'Planta': '',
            'Psíquico': '',
            'Agua': '',
            'Electrico': ''
        };
        return emojis[type] || '';
    };

    // Función para obtener el color según el tipo
    const getTypeColor = (type) => {
        const colors = {
            'Fuego': '#DE1F1F',
            'Planta': '#1FDE32',
            'Psíquico': '#D11FDE',
            'Agua': '#541FDE',
            'Electrico': '#E0D30D'
        };
        return colors[type] || '#95a5a6';
    };

    // Función para obtener ruta de imagen del tipo
    const getTypeImage = (type) => {
        const images = {
            'Fuego': '/public/imagenes/typofuego.png',
            'Planta': '/public/imagenes/typoplanta.png',
            'Psíquico': '/public/imagenes/typopsico.png',
            'Agua': '/public/imagenes/typoagua.png',
            'Electrico': '/public/imagenes/typoelectrico.png'
        };
        return images[type] || '/public/imagenes/otro.png';
    };

    return (
        <li className="person-item">
            {/* Avatar con emoji (estilo Pokémon) */}
            <div
                className="person-avatar"
                style={{ backgroundColor: getTypeColor(person.type) }}
            >
                {getTypeEmoji(person.type)}
            </div>

            {/* Información de la persona */}
            <div className="person-info">
                <div className="person-header">
                    <h3 className="person-name">{person.name}</h3>
                    <span
                        className="person-type"
                        style={{ backgroundColor: getTypeColor(person.type) }}
                    >
                        {person.type}
                    </span>
                </div>

                {person.phone && (
                    <p 
                        className="person-detail"
                        style={{
                            boxShadow: `0 0 20px 0 ${getTypeColor(person.type)}`
                        }}
                    >
                         {person.phone}
                    </p>
                )}

                {person.email && (
                    <p 
                        className="person-detail"
                        style={{
                            boxShadow: `0 0 20px 0 ${getTypeColor(person.type)}`
                        }}
                    >
                        ✉️ {person.email}
                    </p>
                )}
            </div>

            {/* Botón para eliminar con imagen del tipo */}
            <div className="person-actions">
                <img 
                    src={getTypeImage(person.type)} 
                    alt={person.type}
                    className="type-image"
                />
                <Button
                    variant="danger"
                    onClick={() => onRemove(person.id)}
                >
                    X
                </Button>
            </div>
        </li>
    );
}