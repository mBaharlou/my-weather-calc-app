"use client";

import { Calculator } from "@/components/calculator";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function CalcPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,#332820_0%,#0b0908_42%,#000_100%)] text-white">
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="fixed left-4 top-4 z-20 md:left-8 md:top-8"
      >
        <motion.div whileHover={{ x: -2 }} whileTap={{ scale: 0.96 }}>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-semibold text-stone-100 shadow-lg shadow-black/25 backdrop-blur-xl transition hover:border-amber-100/25 hover:bg-white/[0.1]"
            aria-label="Back to weather page"
          >
            <ArrowLeft className="size-4" />
            Back
          </Link>
        </motion.div>
      </motion.div>
      <div className="flex min-h-screen items-center justify-center px-4 py-12">
        <Calculator />
      </div>
    </main>
  );
}
