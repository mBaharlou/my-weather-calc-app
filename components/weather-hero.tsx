"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { formatFullTime, formatPlace } from "@/lib/format";
import type { WeatherBundle } from "@/types/weather";
import { CurrentStats } from "@/components/current-stats";
import { WeatherEffects } from "@/components/weather-effects";
import { WeatherIcon } from "@/components/weather-icon";

export function WeatherHero({ weather, dark }: { weather: WeatherBundle; dark: boolean }) {
  const { current, location } = weather;

  return (
    <motion.section
      key={`${location.id}-${current.localTime}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={`relative overflow-hidden px-1 py-8 md:px-3 md:py-12 ${dark ? "text-white" : "text-slate-950"}`}
    >
      <WeatherEffects condition={current.condition} isDay={current.isDay} />

      <div className="relative grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
        <div>
          <div
            className="flex flex-wrap items-center gap-3 text-sm font-medium opacity-85"
            style={{ textShadow: dark ? "0 8px 24px rgba(103, 232, 249, 0.18)" : "0 8px 24px rgba(14, 116, 144, 0.14)" }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-current/10 bg-current/[0.03] px-3 py-1.5 backdrop-blur-sm">
              <MapPin className="size-4" />
              {formatPlace(location.name, location.admin1, location.country)}
            </span>
            <span>{formatFullTime(current.localTime)}</span>
          </div>

          <div className="mt-8 flex items-start gap-5">
            <WeatherIcon code={current.weatherCode} className="mt-3 size-12 opacity-80 md:size-16" />
            <div>
              <div
                className={`bg-clip-text text-[6rem] font-semibold leading-none tracking-[-0.06em] text-transparent md:text-[8rem] ${
                  dark
                    ? "bg-gradient-to-b from-cyan-100 via-sky-300 to-blue-400"
                    : "bg-gradient-to-b from-amber-200 via-amber-500 to-orange-500"
                }`}
                style={{
                  textShadow: dark
                    ? "0 16px 38px rgba(56, 189, 248, 0.28), 0 2px 12px rgba(0, 0, 0, 0.45)"
                    : "0 16px 36px rgba(251, 146, 60, 0.24), 0 2px 10px rgba(255, 255, 255, 0.72)"
                }}
              >
                {current.temperature}°
              </div>
              <p
                className="mt-3 text-xl font-medium md:text-2xl"
                style={{ textShadow: dark ? "0 10px 28px rgba(0, 0, 0, 0.4)" : "0 10px 28px rgba(14, 116, 144, 0.16)" }}
              >
                {current.conditionLabel}
              </p>
            </div>
          </div>
        </div>

        <CurrentStats current={current} dark={dark} />
      </div>
    </motion.section>
  );
}
