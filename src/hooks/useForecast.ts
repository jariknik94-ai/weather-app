import { useEffect, useState } from "react";
import { fetchForecast } from "../api/weatherApi";
import { ForecastResponse } from "../types/weather";

/**
 * 📊 Хук прогноза погоды на 7 дней
 */
export const useForecast = (lat: number, lng: number) => {
  const [data, setData] = useState<ForecastResponse["daily"] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchForecast(lat, lng);
        setData(res.daily);
      } catch (e) {
        console.error("Forecast error:", e);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [lat, lng]);

  return { data, loading };
};