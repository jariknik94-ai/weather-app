// 🧭 Тип ответа геокодинга Open-Meteo
export interface GeoResult {
  latitude: number;
  longitude: number;
  name: string;
}

export interface GeoResponse {
  results?: GeoResult[]; // может быть undefined → важно для защиты
}

// 🌡 Текущая погода
export interface CurrentWeather {
  temperature: number;
  windspeed: number;
  weathercode: number;
}

// 📦 Ответ текущей погоды
export interface WeatherResponse {
  current_weather: CurrentWeather;
}

// 📊 Прогноз на 7 дней
export interface ForecastResponse {
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    weathercode: number[];
  };
}