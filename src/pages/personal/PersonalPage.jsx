import { useState } from "react";
import ProfileCard from "./ProfileCard";
import "./ProfileStyles.css";

const initialUser = {
    photo: null, // файл
    photoPreview: "https://fekrait.com/uploads/topics/16750304198773.jpg", // початкове прев’ю
    fullName: "Мудрий Семен Семенович",
    phone: "+38 (066) 046-74-33",
    email: "mudriy@gmail.com",
    city: "Рівне",
    experience: "Дуже великий",
    skills: "JavaScript, React, Git, C++, C#, Python, HTML5, CSS, Bootstrap, Робота з БД, Figma, Canva",
    bio: "Завжди готовий"
};

const PersonalPage = () => {
    const [formData, setFormData] = useState(initialUser);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePhotoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const previewURL = URL.createObjectURL(file);
            setFormData(prev => ({
                ...prev,
                photo: file,
                photoPreview: previewURL
            }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Оновлені дані:", {
            ...formData,
            photo: formData.photo // це буде File-об’єкт
        });
    };

    const handleReset = () => {
        setFormData(initialUser);
    };

    return (
        <div className="page-container">
            <h1>Персональна сторінка</h1>
            <ProfileCard
                data={formData}
                onChange={handleChange}
                onPhotoChange={handlePhotoChange}
                onSubmit={handleSubmit}
                onReset={handleReset}
            />
        </div>
    );
};

export default PersonalPage;