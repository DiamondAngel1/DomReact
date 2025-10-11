const ProfileCard = ({ data, onChange, onPhotoChange, onSubmit, onReset }) => {
    return (
        <form onSubmit={onSubmit} className="profile-card editable">
            <img
                src={data.photoPreview}
                alt={data.fullName}
                className="profile-photo"
            />

            <label>
                <strong>Фото (файл):</strong>
                <input type="file" accept="image/*" onChange={onPhotoChange} />
            </label>

            <label>
                <strong>ПІБ:</strong>
                <input type="text" name="fullName" value={data.fullName} onChange={onChange} />
            </label>

            <label>
                <strong>Місто:</strong>
                <input type="text" name="city" value={data.city} onChange={onChange} />
            </label>

            <label>
                <strong>Телефон:</strong>
                <input type="text" name="phone" value={data.phone} onChange={onChange} />
            </label>

            <label>
                <strong>Email:</strong>
                <input type="email" name="email" value={data.email} onChange={onChange} />
            </label>

            <label>
                <strong>Досвід:</strong>
                <input type="text" name="experience" value={data.experience} onChange={onChange} />
            </label>

            <label>
                <strong>Навички:</strong>
                <textarea name="skills" rows="2" value={data.skills} onChange={onChange} />
            </label>

            <label>
                <strong>Про себе:</strong>
                <textarea name="bio" rows="5" value={data.bio} onChange={onChange} />
            </label>

            <div className="button-group">
                <button type="submit" className="btn btn-primary">Зберегти</button>
                <button type="button" className="btn btn-secondary" onClick={onReset}>Скинути</button>
            </div>
        </form>
    );
};

export default ProfileCard;