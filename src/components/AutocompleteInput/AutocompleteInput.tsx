import {
  useEffect,
  useRef,
  useState
} from "react";

import { Form, ListGroup } from "react-bootstrap";
import { fetchCoordinates } from "../../api/weatherApi";
import { GeoResult } from "../../types/weather";
import { citiesMap } from "../../utils/cities";
import { useNavigate } from "react-router-dom";
import { useDebounce } from "../../hooks/useDebounce";

/**
 * 🔍 Autocomplete (production version)
 * + debounce
 * + keyboard navigation
 * + click outside
 */
export const AutocompleteInput = () => {
  const [value, setValue] = useState("");
  const [options, setOptions] = useState<GeoResult[]>([]);
  const [activeIndex, setActiveIndex] = useState(-1);

  const debouncedValue = useDebounce(value, 300);
  const navigate = useNavigate();

  const wrapperRef = useRef<HTMLDivElement>(null);

  /**
   * 🌍 запрос городов (debounced)
   */
  useEffect(() => {
    const load = async () => {
      if (debouncedValue.length < 2) {
        setOptions([]);
        return;
      }

      const res = await fetchCoordinates(debouncedValue);
      setOptions(res.results || []);
    };

    load();
  }, [debouncedValue]);

  /**
   * ❌ click outside close
   */
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) {
        setOptions([]);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () =>
      document.removeEventListener("click", handleClickOutside);
  }, []);

  /**
   * ⌨️ keyboard navigation
   */
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      setActiveIndex((prev) =>
        Math.min(prev + 1, options.length - 1)
      );
    }

    if (e.key === "ArrowUp") {
      setActiveIndex((prev) => Math.max(prev - 1, 0));
    }

    if (e.key === "Enter" && options[activeIndex]) {
      selectCity(options[activeIndex]);
    }
  };

  /**
   * 📌 выбор города
   */
  const selectCity = (item: GeoResult) => {
    setValue(citiesMap[item.name] || item.name);
    setOptions([]);

    navigate(
      `/weather/${item.name}?lat=${item.latitude}&lng=${item.longitude}`
    );
  };

  return (
    <div ref={wrapperRef} style={{ position: "relative" }}>
      <Form.Control
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Введите город"
      />

      {options.length > 0 && (
        <ListGroup
          style={{
            position: "absolute",
            width: "100%",
            zIndex: 10,
          }}
        >
          {options.map((item, i) => (
            <ListGroup.Item
              key={i}
              active={i === activeIndex}
              action
              onClick={() => selectCity(item)}
            >
              {citiesMap[item.name] || item.name}
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
    </div>
  );
};