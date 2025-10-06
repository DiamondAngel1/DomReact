import PetPhoto from "./bobr.jpg"
const PetCard = ({ name, type, breed, age, city, favoriteFood, description }) => {
    return (
        <div className="pet-card">
            <img src={PetPhoto} alt={name} className="pet-photo" />
            <div className="pet-info">
                <h2>{name}</h2>
                <p><strong>Тип:</strong> {type}</p>
                <p><strong>Порода:</strong> {breed}</p>
                <p><strong>Вік:</strong> {age}</p>
                <p><strong>Місто:</strong> {city}</p>
                <p><strong>Улюблена їжа:</strong> {favoriteFood}</p>
                <p><strong>Опис:</strong> {description}</p>
            </div>
        </div>
    );
};

export default PetCard;