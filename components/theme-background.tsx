"use client";

import { motion } from "framer-motion";
import type { WeatherTheme } from "@/lib/weather-style";

export function ThemeBackground({ theme }: { theme: WeatherTheme }) {
  const isNight = theme.mode === "night";

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
      animate={{
        background: isNight
          ? "linear-gradient(180deg, #050814 0%, #07111f 48%, #0d1421 100%)"
          : "linear-gradient(180deg, #f4fbff 0%, #eaf7ff 42%, #ffffff 100%)"
      }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <motion.div
        className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full blur-3xl"
        animate={{
          opacity: isNight ? 0.18 : 0.28,
          backgroundColor: isNight ? "#67e8f9" : "#facc15"
        }}
        transition={{ duration: 0.8 }}
      />
    </motion.div>
  );
}
