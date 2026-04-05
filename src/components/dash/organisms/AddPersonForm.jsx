import { useState } from "react";
import Input from "../atoms/Input";
import Button from "../atoms/Button";

// Formulario para agregar nuevas personas
export default function AddPersonForm({ onAdd, types }) {
    const [formData, setFormData] = useState({
        name: "",
        type: types[0], // Primer tipo por defecto
        phone: "",
        email: ""
    });

    // Obtener color según el tipo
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

    const handleSubmit = (e) => {
        e.preventDefault();
        const cleanName = formData.name.trim();
        if (!cleanName) return; // Si no hay nombre, no hace nada

        onAdd({
            name: cleanName,
            type: formData.type,
            phone: formData.phone.trim(),
            email: formData.email.trim()
        });

        // Limpiar formulario
        setFormData({
            name: "",
            type: types[0],
            phone: "",
            email: ""
        });
    }

    const handleChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    }

    return (
        <form className="add-person-form" onSubmit={handleSubmit}>
            <div className="form-row">
                <Input
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Nombre completo..."
                    required
                    style={{
                        boxShadow: `0 0 0 0 ${getTypeColor(formData.type)}33, 0 0 20px 0 ${getTypeColor(formData.type)}`
                    }}
                />

                <select
                    value={formData.type}
                    onChange={(e) => handleChange('type', e.target.value)}
                    className="type-select"
                    style={{
                        boxShadow: `0 0 20px 0 ${getTypeColor(formData.type)}`
                    }}
                >
                    {types.map(type => (
                        <option key={type} value={type}>{type}</option>
                    ))}
                </select>
            </div>

            <div className="form-row">
                <Input
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="Teléfono (opcional)"
                    style={{
                        boxShadow: `0 0 20px 0 ${getTypeColor(formData.type)}`
                    }}
                />

                <Input
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="Email (opcional)"
                    type="email"
                    style={{
                        boxShadow: `0 0 20px 0 ${getTypeColor(formData.type)}`
                    }}
                />
            </div>

            <div className="form-row">
                <Button type="submit" className="flex items-center gap-2">
                    <img src="/imagenes/pokebola.png" alt="Pokebola" className='h-6 w-6' />
                    Agregar Entrenador
                </Button>
            </div>
        </form>
    );
}