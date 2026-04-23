"use client";

import { motion } from "framer-motion";
import type { WeatherBundle } from "@/types/weather";
import { DailyCard, HourlyCard } from "@/components/forecast-card";
import { WeatherIcon } from "@/components/weather-icon";

export function ForecastSections({ weather, dark }: { weather: WeatherBundle; dark: boolean }) {
  return (
    <div className="space-y-8">
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        className="space-y-4"
      >
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold">Upcoming hours</h2>
            <p className="mt-1 text-sm opacity-70">The next 24 hours at a glance.</p>
          </div>
        </div>
        <div className="weather-scrollbar flex gap-4 overflow-x-auto pb-3">
          {weather.hourly.map((item) => (
            <HourlyCard key={item.time} item={item} dark={dark} />
          ))}
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        className="space-y-4"
      >
        <h2 className="text-2xl font-semibold">Eight-day forecast</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {weather.daily.map((item, index) => (
            <DailyCard key={item.date} item={item} dark={dark} accentIndex={index} />
          ))}
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        className="space-y-4"
      >
        <div
          style={{ textShadow: dark ? "0 10px 24px rgba(0, 0, 0, 0.34)" : "0 10px 24px rgba(14, 116, 144, 0.12)" }}
        >
          <h2 className="text-2xl font-semibold">Yesterday</h2>
          <p className="mt-1 text-sm opacity-70">A clean recap of the previous day without breaking the page flow.</p>
        </div>
        <div className="grid max-w-3xl gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end">
          <div
            className="flex items-start justify-between gap-4"
            style={{ textShadow: dark ? "0 8px 20px rgba(0, 0, 0, 0.34)" : "0 8px 20px rgba(14, 116, 144, 0.12)" }}
          >
            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.24em] opacity-60">Previous day</div>
              <div className="mt-3 text-3xl font-semibold md:text-4xl">{weather.previousDay.conditionLabel}</div>
              <div className="mt-2 text-sm opacity-70">A quieter view of yesterday&apos;s conditions and temperature range.</div>
            </div>
            <WeatherIcon code={weather.previousDay.weatherCode} className="size-10 shrink-0 opacity-85 md:size-12" />
          </div>

          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Low", value: weather.previousDay.min },
              { label: "Avg", value: weather.previousDay.avg },
              { label: "High", value: weather.previousDay.max }
            ].map((stat) => (
              <div
                key={stat.label}
                className={`border-l pl-4 ${dark ? "border-white/[0.12]" : "border-sky-200/80"}`}
                style={{ textShadow: dark ? "0 8px 20px rgba(0, 0, 0, 0.34)" : "0 8px 20px rgba(14, 116, 144, 0.12)" }}
              >
                <div className="text-xs uppercase tracking-[0.24em] opacity-60">{stat.label}</div>
                <div className="mt-3 text-2xl font-semibold md:text-3xl">{stat.value}°</div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
}
