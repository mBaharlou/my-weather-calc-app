import { getWeatherMeta } from "@/lib/weather-codes";
import type {
  CurrentWeather,
  DailyWeather,
  HourlyWeather,
  LocationResult,
  WeatherBundle
} from "@/types/weather";

const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

type OpenMeteoLocation = {
  id: number;
  name: string;
  country: string;
  admin1?: string;
  latitude: number;
  longitude: number;
  timezone: string;
};

type ForecastResponse = {
  current: {
    time: string;
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    wind_speed_10m: number;
    uv_index: number;
    weather_code: number;
    is_day: number;
  };
  hourly: {
    time: string[];
    temperature_2m: number[];
    apparent_temperature: number[];
    relative_humidity_2m: number[];
    wind_speed_10m: number[];
    weather_code: number[];
    is_day: number[];
  };
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    weather_code: number[];
    sunrise: string[];
    sunset: string[];
  };
};

export const defaultLocation: LocationResult = {
  id: 745044,
  name: "Istanbul",
  country: "Turkey",
  admin1: "Istanbul",
  latitude: 41.01384,
  longitude: 28.94966,
  timezone: "Europe/Istanbul"
};

export async function searchLocations(query: string): Promise<LocationResult[]> {
  if (query.trim().length < 2) return [];

  const params = new URLSearchParams({
    name: query,
    count: "8",
    language: "en",
    format: "json"
  });

  const response = await fetch(`${GEOCODING_URL}?${params.toString()}`);
  if (!response.ok) {
    throw new Error("Location search failed. Please try again.");
  }

  const data = (await response.json()) as { results?: OpenMeteoLocation[] };
  return (data.results ?? []).map((item) => ({
    id: item.id,
    name: item.name,
    country: item.country,
    admin1: item.admin1,
    latitude: item.latitude,
    longitude: item.longitude,
    timezone: item.timezone
  }));
}

export async function getWeather(location: LocationResult): Promise<WeatherBundle> {
  const params = new URLSearchParams({
    latitude: String(location.latitude),
    longitude: String(location.longitude),
    timezone: location.timezone,
    forecast_days: "8",
    past_days: "1",
    temperature_unit: "celsius",
    wind_speed_unit: "kmh",
    current: [
      "temperature_2m",
      "apparent_temperature",
      "relative_humidity_2m",
      "wind_speed_10m",
      "uv_index",
      "weather_code",
      "is_day"
    ].join(","),
    hourly: [
      "temperature_2m",
      "apparent_temperature",
      "relative_humidity_2m",
      "wind_speed_10m",
      "weather_code",
      "is_day"
    ].join(","),
    daily: ["weather_code", "temperature_2m_max", "temperature_2m_min", "sunrise", "sunset"].join(",")
  });

  const response = await fetch(`${FORECAST_URL}?${params.toString()}`);

  if (!response.ok) {
    throw new Error("Weather data could not be loaded. Please try another location.");
  }

  const data = (await response.json()) as ForecastResponse;
  const current = normalizeCurrent(data.current);
  const hourly = normalizeHourly(data.hourly, data.current.time).slice(0, 24);
  const normalizedDaily = normalizeDaily(data.daily);

  return {
    location,
    current,
    hourly,
    previousDay: normalizedDaily[0],
    daily: normalizedDaily.slice(1)
  };
}

function normalizeCurrent(current: ForecastResponse["current"]): CurrentWeather {
  const meta = getWeatherMeta(current.weather_code);

  return {
    temperature: Math.round(current.temperature_2m),
    feelsLike: Math.round(current.apparent_temperature),
    humidity: current.relative_humidity_2m,
    windSpeed: Math.round(current.wind_speed_10m),
    uvIndex: Math.round(current.uv_index * 10) / 10,
    weatherCode: current.weather_code,
    condition: meta.condition,
    conditionLabel: meta.label,
    localTime: current.time,
    isDay: current.is_day === 1
  };
}

function normalizeHourly(hourly: ForecastResponse["hourly"], currentTime: string): HourlyWeather[] {
  const currentIndex = hourly.time.findIndex((time) => time >= currentTime);
  const startIndex = Math.max(currentIndex, 0);

  return hourly.time.slice(startIndex).map((time, index) => {
    const sourceIndex = startIndex + index;
    const meta = getWeatherMeta(hourly.weather_code[sourceIndex]);

    return {
      time,
      temperature: Math.round(hourly.temperature_2m[sourceIndex]),
      feelsLike: Math.round(hourly.apparent_temperature[sourceIndex]),
      humidity: hourly.relative_humidity_2m[sourceIndex],
      windSpeed: Math.round(hourly.wind_speed_10m[sourceIndex]),
      weatherCode: hourly.weather_code[sourceIndex],
      condition: meta.condition,
      conditionLabel: meta.label,
      isDay: hourly.is_day[sourceIndex] === 1
    };
  });
}

function normalizeDaily(daily: ForecastResponse["daily"]): DailyWeather[] {
  return daily.time.map((date, index) => {
    const max = Math.round(daily.temperature_2m_max[index]);
    const min = Math.round(daily.temperature_2m_min[index]);
    const meta = getWeatherMeta(daily.weather_code[index]);

    return {
      date,
      max,
      min,
      avg: Math.round((max + min) / 2),
      weatherCode: daily.weather_code[index],
      condition: meta.condition,
      conditionLabel: meta.label,
      sunrise: daily.sunrise[index],
      sunset: daily.sunset[index]
    };
  });
}
