import Clock from "./Clock";
import "./ClockStyles.css";

const ClockApp = () => {
    return (
        <div className="clock-container">
            <h1>Поточний час</h1>
            <Clock format="HH:mm:ss" />
        </div>
    );
};

export default ClockApp;