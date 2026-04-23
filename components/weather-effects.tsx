"use client";

import { motion } from "framer-motion";
import type { WeatherCondition } from "@/types/weather";

export function WeatherEffects({ condition, isDay }: { condition: WeatherCondition; isDay: boolean }) {
  if (condition === "rain" || condition === "drizzle" || condition === "storm") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]">
        {Array.from({ length: 22 }).map((_, index) => (
          <motion.span
            key={index}
            className="absolute top-0 h-12 w-px bg-white/40"
            style={{ left: `${(index * 9) % 100}%` }}
            animate={{ y: ["-20%", "125%"], opacity: [0, 0.65, 0] }}
            transition={{
              duration: 1.1 + (index % 5) * 0.12,
              repeat: Infinity,
              delay: index * 0.06,
              ease: "linear"
            }}
          />
        ))}
      </div>
    );
  }

  if (condition === "snow") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]">
        {Array.from({ length: 24 }).map((_, index) => (
          <motion.span
            key={index}
            className="absolute top-0 size-1.5 rounded-full bg-white/75"
            style={{ left: `${(index * 13) % 100}%` }}
            animate={{ y: ["-10%", "115%"], x: [0, index % 2 ? 18 : -18], opacity: [0, 0.8, 0] }}
            transition={{
              duration: 4 + (index % 6) * 0.4,
              repeat: Infinity,
              delay: index * 0.18,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
    );
  }

  if (condition === "clear") {
    return (
      <motion.div
        aria-hidden="true"
        className={`pointer-events-none absolute right-8 top-8 size-28 rounded-full blur-xl ${
          isDay ? "bg-amber-300/45" : "bg-cyan-100/18"
        }`}
        animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.8, 0.55] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
    );
  }

  return null;
}
