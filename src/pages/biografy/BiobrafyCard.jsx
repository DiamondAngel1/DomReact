const BiografyCard = ({name, birthDay, dieDay, about, isDarkTheme }) => {
    return (
        <div className={`biografy-card ${isDarkTheme ? "dark" : "light"}`}>
            <img src="https://holstpro.com.ua/image/data/BLOG/Vincent_van_Gogh_-_Self-portrait_3.jpg" alt="van gogh" className="biografy-portrait" />
            <div className="biografy-info">
                <h2>{name}</h2>
                <p><strong>Дата народження:</strong> {birthDay}</p>
                <p><strong>Дата смерті:</strong> {dieDay}</p>
                <p><strong>Біографія:</strong> {about}</p>
            </div>
        </div>
    );
};

export default BiografyCard;