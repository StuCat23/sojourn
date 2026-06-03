"use client";

import { motion } from "framer-motion";
import { MapPin, Pen } from "lucide-react";

const entry = {
  city: "Cinque Terre",
  country: "Italy",
  date: "14 JUL 2024",
  body: "The cliffside villages clung to the rocks like they were whispering secrets to the sea. I ate focaccia on a boat, watched the sun turn the water copper. Some places make you feel like time stopped — just for you.",
  tags: ["Peaceful", "Coastal", "Solo"],
};

export default function Concept() {
  return (
    <section
      id="concept"
      className="relative bg-[#0D0D0D] py-32 md:py-44"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-14">
        <div className="grid grid-cols-1 items-center gap-16 md:grid-cols-2 md:gap-24">

          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <p className="mb-4 font-mono text-[11px] tracking-[0.25em] text-[#F59E0B]">
              WHAT IS SOJOURN
            </p>
            <h2 className="font-serif text-5xl font-light italic leading-tight text-[#E8DCC8] md:text-6xl">
              Capture the feeling
              <br />
              before it fades.
            </h2>
            <div className="mt-7 h-px w-10 bg-[#F59E0B]/55" />
            <p className="mt-8 font-sans text-[15px] leading-relaxed text-[#A08060]">
              Sojourn is a travel diary built for people who care about
              remembering. Not just where you went — but how it felt. Write
              rich, searchable entries tied to each destination, and build a
              personal archive of everywhere you&apos;ve ever been.
            </p>
            <p className="mt-4 font-sans text-[15px] leading-relaxed text-[#A08060]">
              Every city. Every meal. Every moment worth keeping.
            </p>
          </motion.div>

          {/* Journal card mockup */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative"
          >
            {/* Shadow layer */}
            <div className="absolute inset-0 translate-x-3 translate-y-3 bg-[#1C1812] opacity-70 rounded-sm" />

            {/* Card */}
            <div className="relative border border-[#E8DCC8]/8 bg-[#1A1208] p-8">
              <div className="mb-6 flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[#F59E0B]">
                    <MapPin className="h-3 w-3" />
                    <span className="font-mono text-[11px] tracking-wider">
                      {entry.city}, {entry.country}
                    </span>
                  </div>
                  <p className="mt-1.5 font-mono text-[9px] tracking-[0.22em] text-[#A08060]/55">
                    {entry.date}
                  </p>
                </div>
                <Pen className="h-3.5 w-3.5 text-[#A08060]/30" />
              </div>

              <div className="mb-6 h-px bg-gradient-to-r from-[#F59E0B]/35 to-transparent" />

              <p className="font-serif text-lg italic leading-relaxed text-[#E8DCC8]/85">
                &ldquo;{entry.body}&rdquo;
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {entry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-[#A08060]/18 px-3 py-1 font-mono text-[9px] tracking-[0.2em] text-[#A08060]/55"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
