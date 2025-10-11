import "./PaintsStyles.css";
import {useEffect, useState} from "react";
import Sun from "../book/sun.png";
import Moon from "../book/moon.png";
import PaintsCard from "./PaintsCard";

const PaintsApp = () => {
    const [isDarkTheme, setIsDarkTheme] = useState(false)
    const paints = {
        paint: [
            {
                name: "Зоряна ніч",
                photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/1200px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg"
            },
            {
                name: "Зоряна ніч над Роною",
                photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Starry_Night_Over_the_Rhone.jpg/1200px-Starry_Night_Over_the_Rhone.jpg"
            },
            {
                name: "Соняшники",
                photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Vincent_Willem_van_Gogh_128.jpg/960px-Vincent_Willem_van_Gogh_128.jpg"
            },
            {
                name: "Автопортрет",
                photo: "https://upload.wikimedia.org/wikipedia/commons/e/ee/Self-Portrait_%28Van_Gogh_September_1889%29.jpg"
            },
            {
                name: "Їдці картоплі",
                photo: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Van-willem-vincent-gogh-die-kartoffelesser-03850.jpg"
            },
            {
                name: "Пшеничне поле з круками",
                photo: "https://upload.wikimedia.org/wikipedia/commons/f/f3/Vincent_van_Gogh_%281853-1890%29_-_Wheat_Field_with_Crows_%281890%29.jpg"
            },
            {
                name: "Іриси",
                photo: "https://upload.wikimedia.org/wikipedia/commons/6/6a/VanGogh-Irises_1.jpg"
            },
            {
                name: "Автопортрет із відрізаним вухом і люлькою",
                photo: "https://upload.wikimedia.org/wikipedia/commons/9/96/Vincent_van_Gogh_-_Self_Portrait_with_Bandaged_Ear_and_Pipe.jpg"
            },
            {
                name: "Арена в Арлі",
                photo: "https://upload.wikimedia.org/wikipedia/commons/b/b3/Vincent_Willem_van_Gogh_028.jpg"
            },
            {
                name: "Нічна тераса кафе",
                photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Vincent_Willem_van_Gogh_-_Cafe_Terrace_at_Night_%28Yorck%29.jpg/960px-Vincent_Willem_van_Gogh_-_Cafe_Terrace_at_Night_%28Yorck%29.jpg"
            },
            {
                name: "Червоні виноградники в Арлі",
                photo: "https://plomin.club/wp-content/uploads/2020/08/2-1.jpg"
            },
            {
                name: "Спальня в Арлі",
                photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Vincent_van_Gogh_-_De_slaapkamer_-_Google_Art_Project.jpg/1200px-Vincent_van_Gogh_-_De_slaapkamer_-_Google_Art_Project.jpg"
            }
        ]
    };
    useEffect(()=>{
        console.log(`Тема: ${isDarkTheme ? "темна" : "світла"}`);
    },[isDarkTheme]);


    return (

        <div className={`page-container ${isDarkTheme ? "dark" : "light"}`}>
            <div className={"theme-toggle"}>
                <span>
                    <img className="theme-icon" src={Sun} alt="sun" />
                </span>
                <div className="checkbox-wrapper-5">
                    <div className="check">
                        <input
                            type="checkbox"
                            id="check-5"
                            checked={isDarkTheme}
                            onChange={() => setIsDarkTheme(!isDarkTheme)}
                        />
                        <label htmlFor="check-5"></label>
                    </div>
                </div>
                <span className="theme-icon">
                    <img className="theme-icon" src={Moon} alt="moon" />
                </span>
            </div>

            <h1>Зібрання картин</h1>
            <PaintsCard {...paints} isDarkTheme={isDarkTheme}/>
        </div>
    );
};

export default PaintsApp;