import { useLocation, useParams, Link } from "react-router-dom";
import { Table, Spinner } from "react-bootstrap";

import { useForecast } from "../../hooks/useForecast";
import { formatDate } from "../../utils/formatDate";
import { weatherInterpretationRu } from "../../utils/weatherCodes";
import { citiesMap } from "../../utils/cities";

/**
 * 🌤 Страница прогноза (табличный premium UI)
 * - сохраняем таблицу (по ТЗ)
 * - делаем визуально как часть единого дизайна
 */
export const WeatherPage = () => {
  const { city } = useParams<{ city: string }>();

  const query = new URLSearchParams(useLocation().search);
  const lat = Number(query.get("lat"));
  const lng = Number(query.get("lng"));

  const { data, loading } = useForecast(lat, lng);

  // ⏳ загрузка
  if (loading) {
    return (
      <div style={{ padding: 40, textAlign: "center" }}>
        <Spinner animation="border" />
      </div>
    );
  }

  // ⚠️ защита
  if (!data) {
    return <div style={{ padding: 20 }}>Нет данных</div>;
  }

  return (
    <div
      style={{
        padding: 30,
        maxWidth: 1000,
        margin: "0 auto",
      }}
    >
      {/* 🔙 назад */}
      <Link
        to="/"
        style={{
          textDecoration: "none",
          color: "#6366f1",
          fontWeight: 500,
        }}
      >
        ← Назад
      </Link>

      {/* 🏙 заголовок */}
      <h2
        className="gradient-title"
        style={{
          marginTop: 15,
          fontSize: 28,
        }}
      >
        {city ? citiesMap[city] : "Город"}
      </h2>

      <p style={{ opacity: 0.6, marginBottom: 25 }}>
        Прогноз на 7 дней
      </p>

      {/* 🧊 glass-контейнер таблицы */}
      <div
        style={{
          background: "rgba(255,255,255,0.6)",
          backdropFilter: "blur(12px)",
          borderRadius: 18,
          padding: 16,
          boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
          overflow: "hidden",
        }}
      >
        <Table
          hover
          responsive
          style={{
            margin: 0,
            borderCollapse: "separate",
            borderSpacing: "0 10px",
          }}
        >
          <thead>
            <tr style={{ opacity: 0.7 }}>
              <th>Дата</th>
              <th>Мин. °C</th>
              <th>Макс. °C</th>
              <th>Состояние</th>
            </tr>
          </thead>

          <tbody>
            {data.time.map((date: string, i: number) => {
              const min = data.temperature_2m_min[i];
              const max = data.temperature_2m_max[i];
              const code = data.weathercode[i];

              return (
                <tr
                  key={date}
                  style={{
                    background: "rgba(255,255,255,0.7)",
                    borderRadius: 12,
                    transition: "0.25s ease",
                    boxShadow: "0 5px 15px rgba(0,0,0,0.04)",
                  }}
                >
                  {/* 📅 дата */}
                  <td style={{ fontWeight: 500 }}>
                    {formatDate(date)}
                  </td>

                  {/* 🌡 min */}
                  <td style={{ opacity: 0.85 }}>
                    {min}°
                  </td>

                  {/* 🌡 max */}
                  <td style={{ fontWeight: 600 }}>
                    {max}°
                  </td>

                  {/* ☁️ погода */}
                  <td>
                    <span
                      style={{
                        padding: "4px 10px",
                        borderRadius: 12,
                        background:
                          "linear-gradient(135deg,#6366f1,#06b6d4)",
                        color: "white",
                        fontSize: 12,
                      }}
                    >
                      {weatherInterpretationRu[code]}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      </div>
    </div>
  );
};