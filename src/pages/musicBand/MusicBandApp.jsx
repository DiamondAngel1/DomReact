import ProfileCard from "./ProfileCard";
import "./ProfileStyles.css";

const PersonalPage = () => {
    const user = {
        fullName: "Тарарук Сюзанна Едуардівна",
        phone: "+38 (066) 046-74-33",
        email: "siuzannatararuk@gmail.com",
        city: "Луцьк",
        experience: "Дуже великий",
        skills: ["JavaScript", "React", "Git", "C++", "C#", "Python","HTML5", "CSS", "Bootstrap", "Робота з БД", "Figma", "Canva"],
        bio: "Я креативна, завжди відкрита до нових можливостей та викликів. Моя історія почалась в далекому 2017, я цікавилась графічним дизайном, фотошопом та задавалась питаннями 'Як створюються сайти?', 'Яким чином різні пристрої можуть взаємодіяти між собою?' і тому подібне. З 2022 зацікавилась в ай ті сфері та зрозуміла що це саме те, з чим буде повязане моє професійне життя."
    };

    return (
        <div className="page-container">
            <h1>Персональна сторінка</h1>
            <ProfileCard {...user} />
        </div>
    );
};

export default PersonalPage;