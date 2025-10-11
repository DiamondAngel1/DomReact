import "./BiografyStyles.css";
import Sun from "../book/sun.png";
import Moon from "../book/moon.png";
import {useEffect, useState} from "react";
import BiografyCard from "./BiobrafyCard";

const BiografyApp = () => {
    const [isDarkTheme, setIsDarkTheme] = useState(false)
    const vanGogh = {
        name: "Vincent Van Gogh",
        birthDay: "30 Березня 1853",
        dieDay: "27 Липня 1890",
        about: "Видатний нідерландський художник-постімпресіоніст (1853-1890), відомий своїми роботами з емоційно насиченими кольорами, драматичними мазками та виразним стилем, що справили величезний вплив на західне мистецтво",
    };
    useEffect(()=>{
        console.log(`Тема: ${isDarkTheme ? "темна" : "світла"}`);
    },[isDarkTheme]);

    return (
        <div className={`biografy-container ${isDarkTheme ? "dark" : "light"}`}>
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


            <h1>Відомий художник</h1>
            <BiografyCard {...vanGogh} isDarkTheme={isDarkTheme} />
        </div>
    );
};

export default BiografyApp;