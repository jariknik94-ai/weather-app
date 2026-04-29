/**
 * 🌍 Запрос координат города
 * Используется для получения latitude/longitude
 */
export const fetchCoordinates = async (city: string) => {
  const res = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
  );

  if (!res.ok) {
    throw new Error("Ошибка получения координат");
  }

  return res.json();
};

/**
 * 🌡 Текущая погода
 */
export const fetchCurrentWeather = async (lat: number, lng: number) => {
  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current_weather=true&windspeed_unit=ms`
  );

  if (!res.ok) {
    throw new Error("Ошибка получения текущей погоды");
  }

  return res.json();
};

/**
 * 📊 Прогноз на 7 дней
 */
export const fetchForecast = async (lat: number, lng: number) => {
  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=GMT`
  );

  if (!res.ok) {
    throw new Error("Ошибка получения прогноза");
  }

  return res.json();
};