"use client";

import { motion } from "framer-motion";
import { BookOpen, Map, Compass } from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Rich diary entries",
    description:
      "Write long-form entries with mood, weather, companions, and anything else that mattered. No templates. No character limits. Just your story.",
    large: true,
  },
  {
    icon: Map,
    title: "Organized by trip",
    description:
      "Browse your entire travel history by destination, date, or journey.",
    large: false,
  },
  {
    icon: Compass,
    title: "Relive the moment",
    description:
      "Scroll back through timelines and re-experience your journeys exactly as they happened.",
    large: false,
  },
];

export default function Features() {
  return (
    <section className="relative bg-[#0D0D0D] pb-32 md:pb-44">
      <div className="mx-auto max-w-6xl px-6 md:px-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="mb-3 font-mono text-[11px] tracking-[0.25em] text-[#F59E0B]">
            FEATURES
          </p>
          <h2 className="font-serif text-5xl font-light text-[#E8DCC8] md:text-6xl">
            Built for those who
            <br />
            travel to remember.
          </h2>
        </motion.div>

        {/* Asymmetric grid: one large card spans 2 cols, two small stacked in 1 col */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`group border border-[#E8DCC8]/7 bg-[#1A1208] p-8 transition-colors hover:border-[#F59E0B]/28 ${
                  feature.large ? "md:col-span-2" : ""
                }`}
              >
                <div className="mb-6 h-px w-8 bg-[#F59E0B] transition-all duration-500 group-hover:w-16" />
                <Icon
                  className="mb-5 h-5 w-5 text-[#F59E0B]/65"
                  strokeWidth={1.5}
                />
                <h3 className="mb-3 font-serif text-2xl font-light text-[#E8DCC8]">
                  {feature.title}
                </h3>
                <p
                  className={`font-sans leading-relaxed text-[#A08060] ${
                    feature.large ? "text-[15px]" : "text-sm"
                  }`}
                >
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
