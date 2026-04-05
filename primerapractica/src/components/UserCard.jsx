function UserCard({ nombre, edad, foto }) {
  return (
    <div className="user-card">
      <img className="user-card__photo" src={foto} alt={nombre} />
      <div className="user-card__info">
        <h2 className="user-card__name">{nombre}</h2>
        <p className="user-card__age">Edad: {edad}</p>
      </div>
    </div>
  );
}

export default UserCard;
