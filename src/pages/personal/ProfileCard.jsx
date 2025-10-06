import MyPhoto from "./me.jpg"
const ProfileCard = ({ fullName, phone, email, city, experience, skills, bio }) => {
    return (
        <div className="profile-card">
            <img src={MyPhoto} alt={fullName} className="profile-photo" />
            <div className="profile-info">
                <h2>{fullName}</h2>
                <p><strong>Місто:</strong> {city}</p>
                <p><strong>Телефон:</strong> {phone}</p>
                <p><strong>Email:</strong> {email}</p>
                <p><strong>Досвід:</strong> {experience}</p>
                <p><strong>Навички:</strong> {skills.join(", ")}</p>
                <p><strong>Про себе:</strong> {bio}</p>
            </div>
        </div>
    );
};

export default ProfileCard;