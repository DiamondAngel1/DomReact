import 'lightbox2/dist/css/lightbox.min.css';
import 'lightbox2/dist/js/lightbox-plus-jquery.min.js';

const PaintsCard = ({ paint, isDarkTheme }) => {
    return (
        <div className={`profile-card ${isDarkTheme ? "dark" : "light"}`}>
            <div className="info">
                <div className="section">
                    <h3>Картини</h3>
                    <div className="paints">
                        {
                            paint.map((paints, index) => (
                                <div key={index} className="paint">
                                    <a href={paints.photo} data-lightbox="gallery" data-title={paints.name}>
                                        <img src={paints.photo} alt={paints.name} className="paint-photo" />
                                    </a>

                                    <p>{paints.name}</p>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaintsCard;