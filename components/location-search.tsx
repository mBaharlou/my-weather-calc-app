"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, MapPin, Search } from "lucide-react";
import { formatPlace } from "@/lib/format";
import { searchLocations } from "@/lib/weather-api";
import type { LocationResult } from "@/types/weather";

export function LocationSearch({
  selected,
  onSelect,
  dark
}: {
  selected: LocationResult;
  onSelect: (location: LocationResult) => void;
  dark: boolean;
}) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<LocationResult[]>([]);
  const [error, setError] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const latestRequestId = useRef(0);

  useEffect(() => {
    const trimmedQuery = query.trim();
    let cancelled = false;

    if (trimmedQuery.length < 2) {
      setResults([]);
      setError("");
      setIsSearching(false);
      return;
    }

    const timeout = window.setTimeout(() => {
      const requestId = latestRequestId.current + 1;
      latestRequestId.current = requestId;

      void (async () => {
        try {
          setIsSearching(true);
          setError("");
          const nextResults = await searchLocations(trimmedQuery);

          if (!cancelled && latestRequestId.current === requestId) {
            setResults(nextResults);
          }
        } catch (searchError) {
          if (!cancelled && latestRequestId.current === requestId) {
            setResults([]);
            setError(searchError instanceof Error ? searchError.message : "Search failed.");
          }
        } finally {
          if (!cancelled && latestRequestId.current === requestId) {
            setIsSearching(false);
          }
        }
      })();

    }, 320);

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
    };
  }, [query]);

  return (
    <section className="space-y-5 px-1 md:px-3">
      <div style={{ textShadow: dark ? "0 10px 28px rgba(0, 0, 0, 0.35)" : "0 10px 28px rgba(14, 116, 144, 0.13)" }}>
        <h2 className="text-2xl font-semibold">Choose a location</h2>
        <p className="mt-1 text-sm opacity-70">
          Search any city worldwide. Weather, local time, and theme update together.
        </p>
      </div>

      <div className="space-y-4">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 opacity-55" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search London, Tokyo, New York..."
            className={`location-input h-14 w-full rounded-2xl border pl-12 pr-12 text-base shadow-lg outline-none backdrop-blur-xl transition ${
              dark
                ? "location-input-dark border-white/[0.12] bg-slate-950/30 text-slate-50 shadow-black/25 placeholder:text-slate-400 focus:border-cyan-200/50 focus:bg-slate-950/40"
                : "location-input-light border-white/70 bg-white/70 text-slate-950 shadow-sky-200/25 placeholder:text-slate-500 focus:border-sky-300 focus:bg-white/82"
            }`}
            spellCheck={false}
            autoComplete="off"
            aria-label="Search for a location"
          />
          {isSearching ? (
            <Loader2 className="absolute right-4 top-1/2 size-5 -translate-y-1/2 animate-spin opacity-60" />
          ) : null}
        </label>

        <div
          className="flex items-center gap-2 text-sm opacity-75"
          style={{ textShadow: dark ? "0 8px 22px rgba(0, 0, 0, 0.35)" : "0 8px 22px rgba(14, 116, 144, 0.12)" }}
        >
          <MapPin className="size-4" />
          Selected: {formatPlace(selected.name, selected.admin1, selected.country)}
        </div>

        <AnimatePresence>
          {error ? (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-3 text-sm text-rose-400">
              {error}
            </motion.p>
          ) : null}
        </AnimatePresence>

        <AnimatePresence>
          {results.length > 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="grid gap-2 md:grid-cols-2"
            >
              {results.map((location) => (
                <button
                  key={location.id}
                  type="button"
                  onClick={() => {
                    onSelect(location);
                    setQuery("");
                    setResults([]);
                    setError("");
                  }}
                  className={`rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-0 ${
                    dark
                      ? "border-white/10 bg-white/[0.04] hover:bg-white/[0.08] focus-visible:ring-cyan-200/60"
                      : "border-sky-100 bg-white/80 hover:border-sky-300 focus-visible:ring-sky-300/80"
                  }`}
                >
                  <div className="font-semibold">{location.name}</div>
                  <div className="mt-1 text-sm opacity-70">{formatPlace(location.admin1 ?? "", undefined, location.country)}</div>
                </button>
              ))}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
