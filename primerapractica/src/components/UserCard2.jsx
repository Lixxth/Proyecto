import "./UserCard.css";

export default function UserCard2({ name,age,photo,description,precio }) {
    return (
        <div className="user-card">
            <img src={photo} alt={name} className="user-card__photo"/>
            <div className="user-card__info">
                <h3 className="user-card__name">{name}</h3>
                <p className="user-card__description">{description}</p>
                <p className="user-card__precio">Precio ${precio}</p>
            </div>
        </div>
    )
}