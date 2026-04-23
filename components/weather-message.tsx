"use client";

import { motion } from "framer-motion";
import { Cloud, CloudRain, Snowflake, Sparkles, SunMedium, Zap } from "lucide-react";
import { getAdvice } from "@/lib/weather-style";
import type { CurrentWeather } from "@/types/weather";

export function WeatherMessage({ current }: { current: CurrentWeather }) {
  const advice = getAdvice(current.condition, current.temperature, current.windSpeed);

  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`relative overflow-hidden rounded-[2rem] bg-gradient-to-br ${advice.tone} p-6 text-slate-950 shadow-2xl md:p-8`}
    >
      <WeatherMoodArt current={current} />
      <motion.div
        aria-hidden="true"
        className="absolute -right-10 -top-10 size-40 rounded-full bg-white/35 blur-2xl"
        animate={{ scale: [1, 1.14, 1], opacity: [0.45, 0.7, 0.45] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative max-w-3xl">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/45 px-3 py-1.5 text-sm font-semibold">
          <Sparkles className="size-4" />
          Weather note
        </div>
        <motion.h2
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-semibold md:text-5xl"
        >
          {advice.title}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="mt-4 text-lg leading-8 text-slate-800 md:text-xl"
        >
          {advice.message}
        </motion.p>
      </div>
    </motion.section>
  );
}

function WeatherMoodArt({ current }: { current: CurrentWeather }) {
  if (current.condition === "rain" || current.condition === "drizzle") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute -right-8 top-8 h-36 w-36 rounded-full border border-white/25 bg-white/18 blur-sm"
          animate={{ y: [0, 8, 0], opacity: [0.45, 0.62, 0.45] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <CloudRain className="absolute right-10 top-10 size-16 text-slate-900/20" strokeWidth={1.5} />
        {Array.from({ length: 7 }).map((_, index) => (
          <motion.span
            key={index}
            className="absolute right-16 top-20 h-12 w-px rounded-full bg-slate-900/18"
            style={{ right: `${2.5 + index * 1.8}rem` }}
            animate={{ y: [-6, 28], opacity: [0, 0.55, 0] }}
            transition={{
              duration: 1.5 + index * 0.06,
              repeat: Infinity,
              delay: index * 0.12,
              ease: "linear"
            }}
          />
        ))}
      </div>
    );
  }

  if (current.condition === "storm") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute -right-12 top-6 h-40 w-40 rounded-[2.5rem] bg-slate-900/15 blur-2xl"
          animate={{ rotate: [0, 8, 0], opacity: [0.3, 0.48, 0.3] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <Zap className="absolute right-14 top-10 size-14 text-slate-950/25" strokeWidth={1.75} />
        {Array.from({ length: 4 }).map((_, index) => (
          <motion.span
            key={index}
            className="absolute rounded-full bg-white/35 blur-xl"
            style={{
              right: `${2 + index * 2.5}rem`,
              top: `${3 + index * 1.4}rem`,
              width: `${4 + index}rem`,
              height: `${1.5 + index * 0.3}rem`
            }}
            animate={{ opacity: [0.08, 0.3, 0.08] }}
            transition={{ duration: 1.8, repeat: Infinity, delay: index * 0.22, ease: "easeInOut" }}
          />
        ))}
      </div>
    );
  }

  if (current.condition === "snow") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute -right-10 top-8 h-36 w-36 rounded-full bg-white/30 blur-xl"
          animate={{ scale: [1, 1.08, 1], opacity: [0.25, 0.5, 0.25] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <Snowflake className="absolute right-12 top-10 size-14 text-slate-900/18" strokeWidth={1.5} />
        {Array.from({ length: 8 }).map((_, index) => (
          <motion.span
            key={index}
            className="absolute rounded-full bg-white/70"
            style={{
              right: `${2 + (index % 4) * 1.5}rem`,
              top: `${5 + Math.floor(index / 2) * 1.25}rem`,
              width: `${0.28 + (index % 3) * 0.08}rem`,
              height: `${0.28 + (index % 3) * 0.08}rem`
            }}
            animate={{ y: [0, 16, 0], x: [0, index % 2 ? 5 : -5, 0], opacity: [0.2, 0.85, 0.2] }}
            transition={{ duration: 4 + index * 0.15, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>
    );
  }

  if (current.condition === "cloudy" || current.condition === "fog") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Cloud className="absolute right-10 top-10 size-16 text-slate-900/18" strokeWidth={1.5} />
        {Array.from({ length: 3 }).map((_, index) => (
          <motion.div
            key={index}
            className="absolute rounded-full bg-white/35 blur-xl"
            style={{
              right: `${1.5 + index * 2.5}rem`,
              top: `${3.5 + index * 1.2}rem`,
              width: `${5 + index * 1.2}rem`,
              height: `${2.5 + index * 0.4}rem`
            }}
            animate={{ x: [0, -8, 0], opacity: [0.2, 0.38, 0.2] }}
            transition={{ duration: 7 + index, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>
    );
  }

  if (current.condition === "clear") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute -right-8 top-6 h-36 w-36 rounded-full bg-amber-200/45 blur-xl"
          animate={{ scale: [1, 1.12, 1], opacity: [0.38, 0.68, 0.38] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
        />
        <SunMedium className="absolute right-10 top-9 size-16 text-amber-700/30" strokeWidth={1.5} />
        <motion.div
          className="absolute right-6 top-5 h-44 w-44 rounded-full border border-white/35"
          animate={{ scale: [0.94, 1.02, 0.94], opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    );
  }

  return null;
}
