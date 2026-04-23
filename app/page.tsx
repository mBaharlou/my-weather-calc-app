"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle } from "lucide-react";
import { ContactSection } from "@/components/contact-section";
import { ForecastSections } from "@/components/forecast-sections";
import { LocationSearch } from "@/components/location-search";
import { Navbar } from "@/components/navbar";
import { ThemeBackground } from "@/components/theme-background";
import { WeatherHero } from "@/components/weather-hero";
import { WeatherMessage } from "@/components/weather-message";
import { WeatherSkeleton } from "@/components/weather-skeleton";
import { defaultLocation, getWeather } from "@/lib/weather-api";
import { getWeatherTheme } from "@/lib/weather-style";
import type { LocationResult, WeatherBundle } from "@/types/weather";

export default function WeatherPage() {
  const [location, setLocation] = useState<LocationResult>(defaultLocation);
  const [weather, setWeather] = useState<WeatherBundle | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const previousWeatherLocationId = useRef<number | null>(null);

  const theme = getWeatherTheme(weather?.current);
  const dark = theme.mode === "night";

  useEffect(() => {
    let cancelled = false;

    async function loadWeather() {
      try {
        setLoading(true);
        setError("");
        const nextWeather = await getWeather(location);
        if (!cancelled) {
          setWeather(nextWeather);
        }
      } catch (weatherError) {
        if (!cancelled) {
          setError(weatherError instanceof Error ? weatherError.message : "Weather could not be loaded.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadWeather();
    return () => {
      cancelled = true;
    };
  }, [location]);

  useEffect(() => {
    if (!weather) {
      return;
    }

    if (previousWeatherLocationId.current === null) {
      previousWeatherLocationId.current = weather.location.id;
      return;
    }

    if (previousWeatherLocationId.current === weather.location.id) {
      return;
    }

    previousWeatherLocationId.current = weather.location.id;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scrollBehavior: ScrollBehavior = prefersReducedMotion ? "auto" : "smooth";

    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: scrollBehavior });
    });
  }, [weather]);

  return (
    <main className={`min-h-screen transition-colors duration-700 ${theme.page}`}>
      <ThemeBackground theme={theme} />
      <Navbar dark={dark} />

      <div className="mx-auto max-w-6xl space-y-10 px-4 pb-16 pt-4 md:space-y-14">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <WeatherSkeleton dark={dark} />
            </motion.div>
          ) : error ? (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`rounded-[2rem] border p-8 ${
                dark ? "border-rose-300/20 bg-rose-400/10" : "border-rose-200 bg-rose-50"
              }`}
            >
              <div className="flex items-center gap-3 text-rose-500">
                <AlertCircle className="size-5" />
                <p className="font-semibold">{error}</p>
              </div>
            </motion.div>
          ) : weather ? (
            <motion.div
              key={weather.location.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-10 md:space-y-14"
            >
              <WeatherHero weather={weather} dark={dark} />
              <ForecastSections weather={weather} dark={dark} />
              <WeatherMessage current={weather.current} />
              <LocationSearch selected={location} onSelect={setLocation} dark={dark} />
              <ContactSection dark={dark} />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </main>
  );
}
