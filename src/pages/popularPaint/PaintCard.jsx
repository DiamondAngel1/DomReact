const PaintCard = ({name, year, genre, about, isDarkTheme }) => {
    return (
        <div className={`paint-card ${isDarkTheme ? "dark" : "light"}`}>
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/1200px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg" alt="star night" className="picture" />
            <div className="paint-info">
                <h2>{name}</h2>
                <p><strong>Рік написання картини:</strong> {year}</p>
                <p><strong>Жанр картини:</strong> {genre}</p>
                <p><strong>Біографія:</strong> {about}</p>
            </div>
        </div>
    );
};

export default PaintCard;