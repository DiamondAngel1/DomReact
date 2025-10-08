const BookCard = ({bookName, autor, genre, cover, pagesQuant, review, isDarkTheme }) => {
    return (
        <div className={`book-card ${isDarkTheme ? "dark" : "light"}`}>
            <img src={cover} alt={bookName} className="book-cover" />
            <div className="book-info">
                <h2>{bookName}</h2>
                <p><strong>Автор:</strong> {autor}</p>
                <p><strong>Жанр:</strong> {genre}</p>
                <p><strong>Кількість сторінок:</strong> {pagesQuant}</p>
                <p><strong>Рецензія:</strong> {review}</p>
            </div>
        </div>
    );
};

export default BookCard;