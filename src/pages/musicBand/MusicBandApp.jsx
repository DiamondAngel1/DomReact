import BandCard from "./BandCard";
import "./BandStyles.css";
import {useEffect, useState} from "react";
import Sun from "../book/sun.png";
import Moon from "../book/moon.png";

const MusicBandApp = () => {
    const [isDarkTheme, setIsDarkTheme] = useState(false)
    const band = {
        bandName: "Жадан і Собаки",
        participants: [
            {
              name: "Сергій Жадан",
              photo: "https://i.scdn.co/image/ab67616100005174a3c740f7f256a480ed481cdc"
            },
            {
                name: "Андрій Пивоваров",
                photo: "https://gdb.currenttime.tv/7ec578a1-f6fd-4811-a93b-994c2e85ac0b_w408_r1_s.jpg"
            },
            {
                name: "Євген Турчинов",
                photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Zhadanthedogs-gdansk-nnastazja-IMG8213.jpg/250px-Zhadanthedogs-gdansk-nnastazja-IMG8213.jpg"
            },
            {
                name: "Віталій Бронішевський",
                photo: "https://www.rbc.ua/static/img/_/p/_proekt__3__8283a8b34e1250747f9b727fa9e19081_480x270.jpg"
            },
            {
                name: "Олександр Меренчук",
                photo: "https://radio.nakypilo.ua/wp-content/uploads/2023/07/photo_2023-07-17-11.50.17.jpeg"
            },
            {
                name: "Артем Дмитриченков",
                photo: "https://i.discogs.com/ocExlEmR1BGl7fQbMb94sTQ8HYooxvGHiZyKPUI2lVU/rs:fit/g:sm/q:90/h:410/w:526/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9BLTUzNzY5/MzItMTc1MDA4MDc3/Mi00MDc4LmpwZWc.jpeg"
            },
            {
                name: "Сергій Кулаєнко",
                photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Sergii_Kulaienko.jpg/250px-Sergii_Kulaienko.jpg"
            }
        ]
        ,
        albums: [
            {
                title: "Радіопромінь",
                photo: "https://upload.wikimedia.org/wikipedia/uk/6/66/%C2%AB%D0%96%D0%B0%D0%B4%D0%B0%D0%BD_%D1%96_%D0%A1%D0%BE%D0%B1%D0%B0%D0%BA%D0%B8%C2%BB_-_%D0%A0%D0%B0%D0%B4%D1%96%D0%BE%D0%BF%D1%80%D0%BE%D0%BC%D1%96%D0%BD%D1%8C_%28%D0%B0%D0%BB%D1%8C%D0%B1%D0%BE%D0%BC%29.jpg",
            },
            {
                title: "Мадонна",
                photo: "https://i1.sndcdn.com/artworks-000592035053-31nk2u-t500x500.jpg"
            },
            {
                title: "Бийся за неї",
                photo: "https://upload.wikimedia.org/wikipedia/uk/3/31/%D0%91%D0%B8%D0%B9%D1%81%D1%8F%D0%97%D0%B0%D0%9D%D0%B5%D1%97%D0%90%D0%BB%D1%8C%D0%B1%D0%BE%D0%BC.jpg"
            },
            {
                title: "Пси",
                photo: "https://upload.wikimedia.org/wikipedia/uk/9/91/%D0%9E%D0%B1%D0%BA%D0%BB%D0%B0%D0%B4%D0%B8%D0%BD%D0%BA%D0%B0_%D0%B0%D0%BB%D1%8C%D0%B1%D0%BE%D0%BC%D1%83_%22%D0%9F%D1%81%D0%B8%22.jpg"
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

            <h1>Моя улюблена музична група</h1>
            <BandCard {...band} isDarkTheme={isDarkTheme}/>
        </div>
    );
};

export default MusicBandApp;