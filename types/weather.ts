export type WeatherCondition =
  | "clear"
  | "cloudy"
  | "fog"
  | "rain"
  | "snow"
  | "storm"
  | "drizzle"
  | "unknown";

export type LocationResult = {
  id: number;
  name: string;
  country: string;
  admin1?: string;
  latitude: number;
  longitude: number;
  timezone: string;
};

export type CurrentWeather = {
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  uvIndex: number;
  weatherCode: number;
  condition: WeatherCondition;
  conditionLabel: string;
  localTime: string;
  isDay: boolean;
};

export type HourlyWeather = {
  time: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
  condition: WeatherCondition;
  conditionLabel: string;
  isDay: boolean;
};

export type DailyWeather = {
  date: string;
  min: number;
  max: number;
  avg: number;
  weatherCode: number;
  condition: WeatherCondition;
  conditionLabel: string;
  sunrise?: string;
  sunset?: string;
};

export type WeatherBundle = {
  location: LocationResult;
  current: CurrentWeather;
  hourly: HourlyWeather[];
  daily: DailyWeather[];
  previousDay: DailyWeather;
};
