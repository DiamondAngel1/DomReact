import BookCard from "./BookCard";
import "./BookStyles.css";
import Sun from "./sun.png";
import Moon from "./moon.png";
import {useEffect, useState} from "react";

const FavoriteBookApp = () => {
    const [isDarkTheme, setIsDarkTheme] = useState(false)
    const book = {
        bookName: "JavaScript: The Definitive Guide: Master the World's Most-Used Programming Language 7th Edition",
        autor: "David Flanagan",
        genre: "Reference work",
        cover: "https://content2.rozetka.com.ua/goods/images/big/352576676.jpg",
        pagesQuant: 704,
        review: "JavaScript — це мова веб-програмування, яка сьогодні використовується більшою кількістю розробників програмного забезпечення, ніж будь-яка інша мова програмування. Протягом майже 25 років цей бестселер був основним посібником для програмістів на JavaScript. Сьоме видання повністю оновлено, щоб охопити версію JavaScript 2020, а нові розділи охоплюють класи, модулі, ітератори, генератори, Promises, async/await і метапрограмування. Усюди ви знайдете яскраві та захоплюючі приклади коду.\n" +
            "\n" +
            "Ця книга призначена для програмістів, які хочуть вивчити JavaScript, і для веб-розробників, які хочуть вивести своє розуміння та майстерність на новий рівень. Він починається з детального пояснення самої мови JavaScript знизу вгору. Потім він спирається на цю основу, щоб охопити веб-платформу та Node.js."
    };
    useEffect(()=>{
        console.log(`Тема: ${isDarkTheme ? "темна" : "світла"}`);
    },[isDarkTheme]);

    return (
        <div className={`book-container ${isDarkTheme ? "dark" : "light"}`}>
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


            <h1>Моя улюблена книга</h1>
            <BookCard {...book} isDarkTheme={isDarkTheme} />
        </div>
    );
};

export default FavoriteBookApp;