import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  LucideIcon,
  Sun
} from "lucide-react";
import { weatherIconName } from "@/lib/weather-codes";

const icons: Record<string, LucideIcon> = {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Sun
};

export function WeatherIcon({ code, className }: { code: number; className?: string }) {
  const Icon = icons[weatherIconName(code)] ?? CloudSun;
  return <Icon className={className} aria-hidden="true" />;
}
