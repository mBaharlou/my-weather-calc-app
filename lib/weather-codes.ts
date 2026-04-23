import type { WeatherCondition } from "@/types/weather";

type ConditionMeta = {
  condition: WeatherCondition;
  label: string;
  icon: string;
};

const weatherCodeMap: Record<number, ConditionMeta> = {
  0: { condition: "clear", label: "Clear sky", icon: "Sun" },
  1: { condition: "clear", label: "Mostly clear", icon: "Sun" },
  2: { condition: "cloudy", label: "Partly cloudy", icon: "CloudSun" },
  3: { condition: "cloudy", label: "Cloudy", icon: "Cloud" },
  45: { condition: "fog", label: "Foggy", icon: "CloudFog" },
  48: { condition: "fog", label: "Rime fog", icon: "CloudFog" },
  51: { condition: "drizzle", label: "Light drizzle", icon: "CloudDrizzle" },
  53: { condition: "drizzle", label: "Drizzle", icon: "CloudDrizzle" },
  55: { condition: "drizzle", label: "Heavy drizzle", icon: "CloudDrizzle" },
  56: { condition: "drizzle", label: "Freezing drizzle", icon: "CloudDrizzle" },
  57: { condition: "drizzle", label: "Freezing drizzle", icon: "CloudDrizzle" },
  61: { condition: "rain", label: "Light rain", icon: "CloudRain" },
  63: { condition: "rain", label: "Rain", icon: "CloudRain" },
  65: { condition: "rain", label: "Heavy rain", icon: "CloudRain" },
  66: { condition: "rain", label: "Freezing rain", icon: "CloudRain" },
  67: { condition: "rain", label: "Freezing rain", icon: "CloudRain" },
  71: { condition: "snow", label: "Light snow", icon: "CloudSnow" },
  73: { condition: "snow", label: "Snow", icon: "CloudSnow" },
  75: { condition: "snow", label: "Heavy snow", icon: "CloudSnow" },
  77: { condition: "snow", label: "Snow grains", icon: "CloudSnow" },
  80: { condition: "rain", label: "Rain showers", icon: "CloudRain" },
  81: { condition: "rain", label: "Rain showers", icon: "CloudRain" },
  82: { condition: "rain", label: "Violent showers", icon: "CloudRain" },
  85: { condition: "snow", label: "Snow showers", icon: "CloudSnow" },
  86: { condition: "snow", label: "Heavy snow showers", icon: "CloudSnow" },
  95: { condition: "storm", label: "Thunderstorm", icon: "CloudLightning" },
  96: { condition: "storm", label: "Thunderstorm with hail", icon: "CloudLightning" },
  99: { condition: "storm", label: "Thunderstorm with hail", icon: "CloudLightning" }
};

export function getWeatherMeta(code: number): ConditionMeta {
  return weatherCodeMap[code] ?? {
    condition: "unknown",
    label: "Mixed weather",
    icon: "CloudSun"
  };
}

export function weatherIconName(code: number) {
  return getWeatherMeta(code).icon;
}
