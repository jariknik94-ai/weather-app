import { useEffect, useState } from "react";
import { fetchCoordinates, fetchCurrentWeather } from "../api/weatherApi";
import { CurrentWeather } from "../types/weather";

/**
 * 🧠 Хук получения текущей погоды
 * - сначала получаем координаты
 * - затем погоду
 */
export const useWeather = (city: string) => {
  const [data, setData] = useState<
    (CurrentWeather & { lat: number; lng: number }) | null
  >(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError(null);

        // 🌍 1. координаты
        const geo = await fetchCoordinates(city);

        // ❗ защита от пустого ответа
        if (!geo.results || geo.results.length === 0) {
          throw new Error("Город не найден");
        }

        const { latitude, longitude } = geo.results[0];

        // 🌡 2. погода
        const weather = await fetchCurrentWeather(latitude, longitude);

        setData({
          ...weather.current_weather,
          lat: latitude,
          lng: longitude,
        });
      } catch (e: any) {
        setError(e.message || "Ошибка загрузки");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [city]);

  return { data, loading, error };
};