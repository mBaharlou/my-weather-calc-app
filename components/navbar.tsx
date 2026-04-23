"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Github, Globe2 } from "lucide-react";

const links = [
  { href: "/", label: "Weather" },
  { href: "/calc", label: "Calc" }
];

export function Navbar({ dark = false }: { dark?: boolean }) {
  const pathname = usePathname();

  return (
    <motion.header
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-50 px-4 py-4"
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-4 py-3 shadow-lg backdrop-blur-xl ${
          dark
            ? "border-white/10 bg-black/35 text-white shadow-black/20"
            : "border-white/50 bg-white/55 text-slate-950 shadow-sky-200/30"
        }`}
        aria-label="Primary navigation"
      >
        <Link href="/" className="flex items-center gap-2 text-sm font-semibold tracking-wide">
          <span className="grid size-8 place-items-center rounded-full bg-sky-500 text-white shadow-glow">
            W
          </span>
          Weather
        </Link>

        <div className={`flex items-center gap-1 rounded-full p-1 text-sm ${dark ? "bg-white/5" : "bg-black/5"}`}>
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-4 py-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-0 ${
                  active ? "text-white" : dark ? "text-slate-300 hover:text-white" : "text-slate-600 hover:text-slate-950"
                } ${dark ? "focus-visible:ring-cyan-200/60" : "focus-visible:ring-sky-300/80"}`}
              >
                {active ? (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-slate-950"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                ) : null}
                <span className="relative">{link.label}</span>
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/mBaharlou"
            target="_blank"
            rel="noreferrer"
            className={`grid size-9 place-items-center rounded-full transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-0 ${
              dark
                ? "hover:bg-white/10 focus-visible:ring-cyan-200/60"
                : "hover:bg-black/10 focus-visible:ring-sky-300/80"
            }`}
            aria-label="GitHub profile"
          >
            <Github className="size-4" />
          </a>
          <a
            href="https://baharlou-mohammad-portfolio.com"
            target="_blank"
            rel="noreferrer"
            className={`grid size-9 place-items-center rounded-full transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-0 ${
              dark
                ? "hover:bg-white/10 focus-visible:ring-cyan-200/60"
                : "hover:bg-black/10 focus-visible:ring-sky-300/80"
            }`}
            aria-label="Portfolio"
          >
            <Globe2 className="size-4" />
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
