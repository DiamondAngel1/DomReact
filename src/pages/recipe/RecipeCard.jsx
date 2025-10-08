const RecipeCard = ({name, ingredients, steps, isDarkTheme }) => {
    return (
        <div className={`dish-card ${isDarkTheme ? "dark" : "light"}`}>
            <img src="https://images.unian.net/photos/2020_04/thumb_files/1200_0_1588081977-7108.jpg" alt={name}
                 className="dish-photo"/>
            <div className="dish">
                <h2>{name}</h2>
                <div className="ingredients">
                    <p><strong>Інгредієнти:</strong> {ingredients}</p>
                    <div className="steps">
                        <h3>Кроки приготування:</h3>
                        {
                            steps.map((step, i) => (
                                <div key={i} className="step-block">
                                    <p><strong>{i + 1}:</strong> {step.step}</p>
                                    <div className="step-photos">
                                        {typeof step.photos === "string" && (
                                            <img src={step.photos} alt={`Крок ${i + 1}`}/>
                                        )}

                                        {Array.isArray(step.photos) && step.photos.map((p, j) => (
                                            <img key={j} src={p.photo} alt={`Крок ${i + 1}.${j + 1}`}/>
                                        ))}

                                        {typeof step.photo === "string" && (
                                            <img src={step.photo} alt={`Крок ${i + 1}`}/>
                                        )}
                                    </div>

                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RecipeCard;