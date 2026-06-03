"use client";

import { motion } from "framer-motion";

const entries = [
  {
    city: "Lisbon",
    country: "Portugal",
    date: "03 MAR 2024",
    excerpt:
      "Pastéis de nata, warm from the oven, on a bench overlooking the city.",
    rotate: "-rotate-1",
    delay: 0,
  },
  {
    city: "Oaxaca",
    country: "Mexico",
    date: "18 NOV 2023",
    excerpt:
      "The mezcal tasted like smoke and memory. The market smelled like marigolds.",
    rotate: "rotate-1",
    delay: 0.07,
  },
  {
    city: "Sarajevo",
    country: "Bosnia",
    date: "01 JUN 2023",
    excerpt:
      "Coffee so thick you could stand a spoon in it. The call to prayer echoed off the hills.",
    rotate: "-rotate-2",
    delay: 0.14,
  },
  {
    city: "Chiang Mai",
    country: "Thailand",
    date: "14 FEB 2024",
    excerpt:
      "Lanterns rising at Loi Krathong. Three thousand wishes floating upward.",
    rotate: "rotate-2",
    delay: 0.21,
  },
  {
    city: "Tbilisi",
    country: "Georgia",
    date: "09 SEP 2023",
    excerpt:
      "Wine from clay jars, a stranger's table, and a song I'll never hear again.",
    rotate: "-rotate-1",
    delay: 0.28,
  },
];

export default function JournalPreview() {
  return (
    <section className="relative overflow-hidden bg-[#111009] py-24 md:py-32">
      {/* Section header */}
      <div className="mx-auto mb-14 max-w-6xl px-6 md:px-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-mono text-[11px] tracking-[0.25em] text-[#F59E0B]">
            FROM THE JOURNAL
          </p>
          <h2 className="mt-2 font-serif text-4xl font-light italic text-[#E8DCC8] md:text-5xl">
            Pages from everywhere.
          </h2>
        </motion.div>
      </div>

      {/* Polaroid horizontal scroll */}
      <div
        className="flex gap-6 overflow-x-auto px-6 pb-8 md:px-14"
        style={{ scrollbarWidth: "none" }}
      >
        {entries.map((entry) => (
          <motion.div
            key={entry.city}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: entry.delay }}
            className={`shrink-0 ${entry.rotate} cursor-pointer transition-all duration-300 hover:rotate-0 hover:scale-[1.03]`}
          >
            {/* Polaroid frame */}
            <div
              className="w-60 bg-[#F5F0E8] p-3.5 pb-10 shadow-2xl"
              style={{ boxShadow: "0 20px 60px rgba(0,0,0,0.6)" }}
            >
              {/* Image area */}
              <div className="mb-3.5 flex h-44 w-full items-center justify-center bg-[#1A1208]">
                <span className="font-mono text-[9px] tracking-[0.25em] text-[#F59E0B]/50">
                  {entry.city.toUpperCase()}
                </span>
              </div>

              {/* Caption */}
              <p className="font-mono text-[9px] tracking-[0.18em] text-[#A08060]">
                {entry.date} · {entry.country}
              </p>
              <p className="mt-1.5 font-serif text-sm italic leading-snug text-[#1A1208]">
                &ldquo;{entry.excerpt}&rdquo;
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
