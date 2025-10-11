import "./PaintStyles.css";
import Sun from "../book/sun.png";
import Moon from "../book/moon.png";
import {useEffect, useState} from "react";
import PaintCard from "./PaintCard";

const PaintApp = () => {
    const [isDarkTheme, setIsDarkTheme] = useState(false)
    const paint = {
        name: "Зоряна ніч",
        year: "1889",
        genre: "Пейзаж",
        about: "У всі часи людей притягували далекі космічні об'єкти, але не так часто їх малювали художники. Картина Ван Гога \"Зоряна ніч\" (1889 р.) залишається одним із найкращих прикладів новаторського зображення нічних пейзажів. Тут стільки нерозгаданих таємниць - він побачив недоступне простому обивателю, випередивши час.",
    };
    useEffect(()=>{
        console.log(`Тема: ${isDarkTheme ? "темна" : "світла"}`);
    },[isDarkTheme]);

    return (
        <div className={`paint-container ${isDarkTheme ? "dark" : "light"}`}>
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


            <h1>Відома картина</h1>
            <PaintCard {...paint} isDarkTheme={isDarkTheme} />
        </div>
    );
};

export default PaintApp;