import { Card, Button, Spinner } from "react-bootstrap";
import { useWeather } from "../../hooks/useWeather";
import { weatherInterpretationRu } from "../../utils/weatherCodes";
import { citiesMap } from "../../utils/cities";
import { useNavigate } from "react-router-dom";
import styles from "./WeatherCard.module.scss";

interface Props {
  city: string; // EN
}

export const WeatherCard = ({ city }: Props) => {
  const { data, loading } = useWeather(city);
  const navigate = useNavigate();

  if (loading) return <Spinner animation="border" />;

  if (!data) {
    return (
      <Card className={styles.card}>
        <Card.Body>
          <Card.Title>{citiesMap[city]}</Card.Title>
          <p>Нет данных</p>
        </Card.Body>
      </Card>
    );
  }

  return (
    <Card className={styles.card}>
      <Card.Body>

        {/* 🏙 RU название города */}
        <Card.Title className={styles.title}>
          {citiesMap[city]}
        </Card.Title>

        {/* 🌡 температура */}
        <div className={styles.temp}>
          {data.temperature}°C
        </div>

        {/* ☁️ погода */}
        <p>
          {weatherInterpretationRu[data.weathercode] || "Неизвестно"}
        </p>

        {/* 💨 ветер */}
        <p>Ветер: {data.windspeed} м/с</p>

        <Button
          onClick={() =>
            navigate(`/weather/${city}?lat=${data.lat}&lng=${data.lng}`)
          }
        >
          Смотреть прогноз
        </Button>
      </Card.Body>
    </Card>
  );
};