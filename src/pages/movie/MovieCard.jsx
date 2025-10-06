const MovieCard = ({ title, director, year, studio, poster, genre, duration, description }) => {
    return (
        <div className="movie-card">
            <img src={poster} alt={title} className="movie-poster" />
            <div className="movie-info">
                <h2>{title}</h2>
                <p><strong>Режисер:</strong> {director}</p>
                <p><strong>Рік випуску:</strong> {year}</p>
                <p><strong>Кіностудія:</strong> {studio}</p>
                <p><strong>Жанр:</strong> {genre}</p>
                <p><strong>Тривалість:</strong> {duration}</p>
                <p><strong>Опис:</strong> {description}</p>
            </div>
        </div>
    );
};

export default MovieCard;