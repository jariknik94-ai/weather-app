import { Container, Row, Col } from "react-bootstrap";
import { WeatherCard } from "../../components/WeatherCard/WeatherCard";
import { AutocompleteInput } from "../../components/AutocompleteInput/AutocompleteInput";
import { citiesMap } from "../../utils/cities";

/**
 * 🏠 Главная страница
 * - карточки с погодой
 * - поиск города
 * - адаптивный grid
 */
export const Home = () => {
  const cities = Object.keys(citiesMap);

  return (
    <Container>
      {/* 🌈 заголовок */}
      <h1 className="text-center gradient-title mb-4">
        Погода сегодня
      </h1>

      {/* 🔍 поиск */}
      <div style={{ maxWidth: 420, margin: "0 auto 30px" }}>
        <AutocompleteInput />
      </div>

      {/* 📦 сетка */}
      <Row className="g-4">
        {cities.map((city) => (
          <Col key={city} lg={4} md={6} sm={12}>
            <WeatherCard city={city} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};