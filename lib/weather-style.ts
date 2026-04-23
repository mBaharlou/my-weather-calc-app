import type { CurrentWeather, WeatherCondition } from "@/types/weather";

export type WeatherTheme = {
  mode: "day" | "night";
  page: string;
  surface: string;
  mutedSurface: string;
  text: string;
  mutedText: string;
  accent: string;
  border: string;
};

export function getWeatherTheme(current?: CurrentWeather): WeatherTheme {
  const isDay = current?.isDay ?? true;

  if (!isDay) {
    return {
      mode: "night",
      page: "bg-[#050814] text-slate-50",
      surface: "bg-white/[0.07]",
      mutedSurface: "bg-white/[0.045]",
      text: "text-slate-50",
      mutedText: "text-slate-300",
      accent: "text-cyan-200",
      border: "border-white/10"
    };
  }

  return {
    mode: "day",
    page: "bg-[#f4fbff] text-slate-950",
    surface: "bg-white/75",
    mutedSurface: "bg-sky-50/80",
    text: "text-slate-950",
    mutedText: "text-slate-600",
    accent: "text-amber-500",
    border: "border-sky-100"
  };
}

export function getAdvice(condition: WeatherCondition, temperature: number, windSpeed: number) {
  if (condition === "snow") {
    return {
      title: "Snowy day mood",
      message: "Bundle up well, step carefully, and enjoy that calm winter atmosphere when you head out.",
      tone: "from-sky-300 via-indigo-300 to-white"
    };
  }

  if (condition === "rain" || condition === "drizzle" || condition === "storm") {
    return {
      title: condition === "storm" ? "Keep it cozy today" : "Rain is in the rhythm",
      message: "Grab an umbrella or raincoat before you leave. Dry socks will feel like a luxury later.",
      tone: "from-cyan-300 via-blue-400 to-violet-400"
    };
  }

  if (temperature <= 5) {
    return {
      title: "Cold air, warm layers",
      message: "Dress warmly and take care of yourself so the day feels crisp instead of uncomfortable.",
      tone: "from-blue-200 via-slate-100 to-cyan-300"
    };
  }

  if (windSpeed >= 32) {
    return {
      title: "Wind has entered the chat",
      message: "Wear something comfortable, secure the loose bits, and keep your plans flexible outside.",
      tone: "from-teal-200 via-lime-200 to-sky-300"
    };
  }

  if (condition === "clear" && temperature >= 20) {
    return {
      title: "The day is showing off",
      message: "Get dressed, go outside, enjoy the sun, grab a cold drink, and maybe rally friends for volleyball.",
      tone: "from-amber-200 via-yellow-300 to-sky-300"
    };
  }

  if (condition === "cloudy") {
    return {
      title: "Soft light kind of day",
      message: "Comfortable layers, easy plans, and a good walk should fit this sky beautifully.",
      tone: "from-slate-200 via-sky-200 to-indigo-200"
    };
  }

  return {
    title: "A good day to move well",
    message: "The weather looks balanced. Dress comfortably and let the day have a little momentum.",
    tone: "from-emerald-200 via-sky-200 to-amber-200"
  };
}
