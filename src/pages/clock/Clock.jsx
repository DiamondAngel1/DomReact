import { useState, useEffect } from "react";

const Clock = ({ format }) => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const tick = setInterval(() => {
            setTime(new Date());
        }, 1000);
        return () => clearInterval(tick);
    }, []);

    const formatTime = (date) => {
        const pad = (n) => n.toString().padStart(2, "0");
        const hours = pad(date.getHours());
        const minutes = pad(date.getMinutes());
        const seconds = pad(date.getSeconds());
        return `${hours}:${minutes}:${seconds}`;
    };

    return <div className="clock-time">{formatTime(time)}</div>;
};

export default Clock;