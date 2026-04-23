import { Droplets, SunMedium, ThermometerSun, Wind } from "lucide-react";
import type { CurrentWeather } from "@/types/weather";

const statMeta = [
  { key: "feelsLike", label: "Feels like", icon: ThermometerSun, suffix: "°" },
  { key: "humidity", label: "Humidity", icon: Droplets, suffix: "%" },
  { key: "windSpeed", label: "Wind", icon: Wind, suffix: " km/h" },
  { key: "uvIndex", label: "UV Index", icon: SunMedium, suffix: "" }
] as const;

function getUvIntensityLabel(uvIndex: number) {
  if (uvIndex <= 2) return "Low";
  if (uvIndex <= 5) return "Moderate";
  if (uvIndex <= 7) return "High";
  if (uvIndex <= 10) return "Very High";
  return "Extreme";
}

export function CurrentStats({ current, dark }: { current: CurrentWeather; dark: boolean }) {
  return (
    <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2 xl:grid-cols-4">
      {statMeta.map((item) => {
        const Icon = item.icon;
        const isUvCard = item.key === "uvIndex";
        const value = current[item.key];
        return (
          <div
            key={item.key}
            className={`min-w-0 border-l pl-4 ${
              dark
                ? isUvCard
                  ? "border-amber-200/30"
                  : "border-white/[0.12]"
                : isUvCard
                  ? "border-amber-300/50"
                  : "border-sky-200/75"
            }`}
            style={{
              textShadow: dark ? "0 8px 20px rgba(0, 0, 0, 0.35)" : "0 8px 18px rgba(14, 116, 144, 0.12)"
            }}
          >
            <div
              className={`flex items-center gap-2 text-sm opacity-75 ${
                isUvCard ? (dark ? "text-amber-100" : "text-amber-700") : ""
              }`}
            >
              <Icon className={`size-4 ${isUvCard ? "opacity-90" : ""}`} />
              {item.label}
            </div>
            <div className="mt-3 text-2xl font-semibold tracking-tight md:text-[1.75rem]">
              {value}
              {item.suffix}
            </div>
            {isUvCard ? (
              <div className={`mt-1 text-sm opacity-75 ${dark ? "text-amber-50/90" : "text-amber-800/80"}`}>
                {getUvIntensityLabel(current.uvIndex)}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
