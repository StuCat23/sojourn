"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";
import { cities } from "@/lib/cities";

export default function Hero() {
  const [cityIndex, setCityIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCityIndex((i) => (i + 1) % cities.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0D0D0D]">
      {/* Warm radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_55%,_#1A1208_0%,_#0D0D0D_100%)]" />

      {/* Top amber line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#F59E0B]/25 to-transparent" />

      {/* Nav */}
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="absolute top-0 left-0 right-0 flex items-center justify-between px-8 py-7 md:px-14"
      >
        <span className="font-serif text-xl tracking-[0.25em] text-[#E8DCC8]/85">
          SOJOURN
        </span>
        <a
          href="#waitlist"
          className="border border-[#F59E0B]/35 px-5 py-2 font-sans text-[11px] tracking-[0.2em] text-[#F59E0B] transition-colors hover:bg-[#F59E0B]/8"
        >
          EARLY ACCESS
        </a>
      </motion.nav>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, letterSpacing: "0.3em" }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="mb-8 font-mono text-[11px] tracking-[0.3em] text-[#F59E0B]"
        >
          A TRAVEL JOURNAL
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.65 }}
          className="font-serif text-6xl font-light italic leading-[1.08] tracking-wide text-[#E8DCC8] sm:text-7xl md:text-8xl lg:text-[7rem]"
        >
          Every trip
          <br />
          <span className="text-[#F59E0B]">deserves</span> to be
          <br />
          remembered.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.95 }}
          className="mt-9 max-w-sm font-sans text-[15px] font-light leading-relaxed text-[#A08060]"
        >
          Create rich diary entries for the places you&apos;ve been.
          Capture the feeling before it fades.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.15 }}
          className="mt-12 flex flex-col items-center gap-5 sm:flex-row"
        >
          <a
            href="#waitlist"
            className="bg-[#F59E0B] px-11 py-4 font-sans text-[12px] font-medium tracking-[0.2em] text-[#0D0D0D] transition-colors hover:bg-[#D97706]"
          >
            JOIN THE WAITLIST
          </a>
          <a
            href="#concept"
            className="font-mono text-[11px] tracking-[0.18em] text-[#A08060] transition-colors hover:text-[#E8DCC8]"
          >
            LEARN MORE ↓
          </a>
        </motion.div>
      </div>

      {/* Rotating coordinates — bottom left */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-8 md:left-14"
      >
        <p className="mb-1.5 font-mono text-[9px] tracking-[0.22em] text-[#A08060]/50">
          CURRENT DESTINATION
        </p>
        <div className="h-4 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={cityIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="font-mono text-[11px] tracking-wider text-[#F59E0B]/75"
            >
              {cities[cityIndex].coords}
            </motion.p>
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Scroll hint — bottom right */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.7 }}
        className="absolute bottom-10 right-8 md:right-14 flex flex-col items-center gap-2.5"
      >
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-3.5 w-3.5 text-[#A08060]/50" />
        </motion.div>
        <span
          className="font-mono text-[9px] tracking-[0.22em] text-[#A08060]/50"
          style={{ writingMode: "vertical-lr" }}
        >
          SCROLL
        </span>
      </motion.div>

      {/* Bottom amber line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#F59E0B]/15 to-transparent" />
    </section>
  );
}
