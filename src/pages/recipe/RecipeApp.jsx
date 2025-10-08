import PetCard from "./PetCard";
import "./PetStyles.css";

const PetApp = () => {
    const pet = {
        name: "Агресивний Віталій Миколайович",
        type: "Бобер",
        breed: "Бобер європейський",
        age: "3 роки",
        city: "Варшава",
        favoriteFood: "Мясо",
        description: "Віталя - бойовий бобер. Пушистий, доглянутий, гарний бобер. Тільки лякає той факт, що при ньому завжди є ніж..."
    };

    return (
        <div className="pet-container">
            <h1>Домашній улюбленець</h1>
            <PetCard {...pet} />
        </div>
    );
};

export default PetApp;