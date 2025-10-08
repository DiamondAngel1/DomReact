const BandCard = ({ bandName, participants, albums, isDarkTheme }) => {
    return (
        <div className={`profile-card ${isDarkTheme ? "dark" : "light"}`}>
            <img src="https://pisni.ua/images/authors/large/zhadan-sobaky.png" alt={bandName} className="profile-photo" />
            <div className="info">
                <h2>{bandName}</h2>
                <div className="section">
                    <h3>Учасники</h3>
                    <div className="participants">
                        {
                            participants.map((member, index) => (
                                <div key={index} className="member">
                                    <img src={member.photo} alt={member.name} className="member-photo"/>
                                    <p>{member.name}</p>
                                </div>
                            ))
                        }
                    </div>
                </div>
                <div className="section">
                    <h3>Альбоми</h3>
                    <div className="albums">
                        {
                            albums.map((album, index) => (
                                <div key={index} className="album" >
                                    <img src={album.photo} alt={album.title} className="album-photo"/>
                                    <p>{album.title}</p>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BandCard;