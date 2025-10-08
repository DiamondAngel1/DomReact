import RecipeCard from "./RecipeCard";
import "./RecipeStyles.css";
import {useEffect, useState} from "react";
import Sun from "../book/sun.png";
import Moon from "../book/moon.png";

const RecipeApp = () => {
    const [isDarkTheme, setIsDarkTheme] = useState(false)
    const dish = {
        name: "Борщ",
        ingredients: "400-500 г Яловичина, 2-2,5 л вода, 2 картоплі, 1 буряк великий або 2 маленьких, 1 цибуля, 1 морква, 70-100 г томатна паста, 2 зубчики часнику (за бажанням), 2-3 ст.л олія, сіль (за смаком), 1 ч.л. цукор.",
        steps: [
            {
                step: "Зварити бульйон: перший злитий, другий залишити, посолити, варити м’ясо до готовності.",
                photos: "https://img-global.cpcdn.com/steps/a0a03529ae82352e/160x128cq80/borshch-ukrayinskii-%D0%BA%D1%80%D0%BE%D0%BA-%D0%BF%D1%80%D0%B8%D0%B3%D0%BE%D1%82%D1%83%D0%B2%D0%B0%D0%BD%D0%BD%D1%8F-1.jpg"
            },
            {
                step: "Підготувати засмажку: обсмажити цибулю, додати моркву, потім буряк.",
                photos: [
                    {
                        photo:"https://img-global.cpcdn.com/steps/d9ca2e1793890723/160x128cq80/borshch-ukrayinskii-%D0%BA%D1%80%D0%BE%D0%BA-%D0%BF%D1%80%D0%B8%D0%B3%D0%BE%D1%82%D1%83%D0%B2%D0%B0%D0%BD%D0%BD%D1%8F-2.jpg"
                    },
                    {
                        photo:"https://img-global.cpcdn.com/steps/2304512691e394d6/160x128cq80/borshch-ukrayinskii-%D0%BA%D1%80%D0%BE%D0%BA-%D0%BF%D1%80%D0%B8%D0%B3%D0%BE%D1%82%D1%83%D0%B2%D0%B0%D0%BD%D0%BD%D1%8F-2.jpg"
                    },
                    {
                        photo:"https://img-global.cpcdn.com/steps/fdff96b07f789c5a/160x128cq80/borshch-ukrayinskii-%D0%BA%D1%80%D0%BE%D0%BA-%D0%BF%D1%80%D0%B8%D0%B3%D0%BE%D1%82%D1%83%D0%B2%D0%B0%D0%BD%D0%BD%D1%8F-2.jpg"
                    }
                ]
            },
            {
                step: "Додати томатну пасту, трішки бульйону, сіль і цукор, тушкувати під кришкою.",
                photos: [
                    {photo: "https://img-global.cpcdn.com/steps/1457d7b522b6257e/160x128cq80/borshch-ukrayinskii-%D0%BA%D1%80%D0%BE%D0%BA-%D0%BF%D1%80%D0%B8%D0%B3%D0%BE%D1%82%D1%83%D0%B2%D0%B0%D0%BD%D0%BD%D1%8F-3.jpg"},
                    {photo: "https://img-global.cpcdn.com/steps/1f8ea6e62da08538/160x128cq80/borshch-ukrayinskii-%D0%BA%D1%80%D0%BE%D0%BA-%D0%BF%D1%80%D0%B8%D0%B3%D0%BE%D1%82%D1%83%D0%B2%D0%B0%D0%BD%D0%BD%D1%8F-3.jpg"},
                    {photo: "https://img-global.cpcdn.com/steps/f0138a9f1bd67381/160x128cq80/borshch-ukrayinskii-%D0%BA%D1%80%D0%BE%D0%BA-%D0%BF%D1%80%D0%B8%D0%B3%D0%BE%D1%82%D1%83%D0%B2%D0%B0%D0%BD%D0%BD%D1%8F-3.jpg"}
                ]
            },
            {
                step: "У готовий бульйон з м’ясом перекласти засмажку, довести до кипіння.",
                photos: "https://img-global.cpcdn.com/steps/76dd2b0a45d415c3/160x128cq80/borshch-ukrayinskii-%D0%BA%D1%80%D0%BE%D0%BA-%D0%BF%D1%80%D0%B8%D0%B3%D0%BE%D1%82%D1%83%D0%B2%D0%B0%D0%BD%D0%BD%D1%8F-4.jpg"
            },
            {
                step: "Додати картоплю кубиком і капусту, варити до м’якості картоплі. Вимкнути вогонь, додати подрібнений часник.",
                photos: [
                    {photo: "https://img-global.cpcdn.com/steps/4e9dfe68f6de7e11/160x128cq80/borshch-ukrayinskii-%D0%BA%D1%80%D0%BE%D0%BA-%D0%BF%D1%80%D0%B8%D0%B3%D0%BE%D1%82%D1%83%D0%B2%D0%B0%D0%BD%D0%BD%D1%8F-5.jpg"},
                    {photo: "https://img-global.cpcdn.com/steps/a8178efe56e5e41b/160x128cq80/borshch-ukrayinskii-%D0%BA%D1%80%D0%BE%D0%BA-%D0%BF%D1%80%D0%B8%D0%B3%D0%BE%D1%82%D1%83%D0%B2%D0%B0%D0%BD%D0%BD%D1%8F-5.jpg"}
                ]
            },
            {
                step: "Дати борщу настоятися, подавати зі сметаною та зеленню.",
                photo: "https://img-global.cpcdn.com/steps/56b7c2dd8bab2797/160x128cq80/borshch-ukrayinskii-%D0%BA%D1%80%D0%BE%D0%BA-%D0%BF%D1%80%D0%B8%D0%B3%D0%BE%D1%82%D1%83%D0%B2%D0%B0%D0%BD%D0%BD%D1%8F-6.jpg"
            }
        ],
    };
    useEffect(()=>{
        console.log(`Тема: ${isDarkTheme ? "темна" : "світла"}`);
    },[isDarkTheme]);

    return (
        <div className={`dish-container ${isDarkTheme ? "dark" : "light"}`}>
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
            <h1>Кулінарний рецепт</h1>
            <RecipeCard {...dish} isDarkTheme={isDarkTheme}/>
        </div>
    );
};

export default RecipeApp;