import React from "react";
import styles from "./WeatherDisplay.jsx";

function WeatherDisplay({ data, city }) {
    return (
        <div className={styles.card}>
            <h2>{city}</h2>
            <p>{data.icon} {data.description}</p>
            <p>Температура: {data.temp}°C</p>
        </div>
    );
}

export default WeatherDisplay;