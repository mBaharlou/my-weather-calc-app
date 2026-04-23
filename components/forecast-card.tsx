"use client";

import { motion } from "framer-motion";
import { formatDay, formatHour } from "@/lib/format";
import type { DailyWeather, HourlyWeather } from "@/types/weather";
import { WeatherIcon } from "@/components/weather-icon";

const dayAccents = {
  dark: [
    "border-emerald-200/10 bg-emerald-300/[0.055]",
    "border-rose-200/10 bg-rose-300/[0.055]",
    "border-teal-200/10 bg-teal-300/[0.055]",
    "border-amber-200/10 bg-amber-300/[0.06]",
    "border-blue-200/10 bg-blue-300/[0.055]",
    "border-violet-200/10 bg-violet-300/[0.05]",
    "border-cyan-200/10 bg-cyan-300/[0.055]"
  ],
  light: [
    "border-emerald-100 bg-emerald-50/80",
    "border-rose-100 bg-rose-50/75",
    "border-teal-100 bg-teal-50/80",
    "border-amber-100 bg-amber-50/80",
    "border-blue-100 bg-blue-50/80",
    "border-violet-100 bg-violet-50/70",
    "border-cyan-100 bg-cyan-50/80"
  ]
};

export function HourlyCard({ item, dark }: { item: HourlyWeather; dark: boolean }) {
  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 380, damping: 26 }}
      className={`min-w-36 rounded-3xl border p-4 ${
        dark ? "border-white/10 bg-white/[0.055]" : "border-sky-100 bg-white/70"
      }`}
    >
      <div className="text-sm font-medium opacity-70">{formatHour(item.time)}</div>
      <WeatherIcon code={item.weatherCode} className="mt-5 size-8" />
      <div className="mt-4 text-3xl font-semibold">{item.temperature}°</div>
      <div className="mt-2 text-xs opacity-70">{item.conditionLabel}</div>
    </motion.article>
  );
}

export function DailyCard({
  item,
  dark,
  label,
  accentIndex = 0
}: {
  item: DailyWeather;
  dark: boolean;
  label?: string;
  accentIndex?: number;
}) {
  const accent = dayAccents[dark ? "dark" : "light"][accentIndex % dayAccents.light.length];

  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 380, damping: 26 }}
      className={`h-full rounded-3xl border p-5 shadow-sm backdrop-blur-sm transition-colors ${accent}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm font-semibold">{label ?? formatDay(item.date)}</div>
          <div className="mt-1 text-xs opacity-70">{item.conditionLabel}</div>
        </div>
        <WeatherIcon code={item.weatherCode} className="size-7" />
      </div>
      <div className="mt-6 grid grid-cols-3 items-end gap-3 text-center">
        <div>
          <div className="text-xs opacity-60">Low</div>
          <div className="text-lg font-semibold">{item.min}°</div>
        </div>
        <div>
          <div className="text-xs opacity-60">Avg</div>
          <div className="text-3xl font-semibold">{item.avg}°</div>
        </div>
        <div>
          <div className="text-xs opacity-60">High</div>
          <div className="text-lg font-semibold">{item.max}°</div>
        </div>
      </div>
    </motion.article>
  );
}
