"use client";

import { motion } from "framer-motion";

export default function Manifesto() {
  return (
    <section className="relative bg-[#0D0D0D] py-32 md:py-48">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F59E0B]/18 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#F59E0B]/18 to-transparent" />

      <div className="mx-auto max-w-3xl px-6 text-center md:px-14">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mx-auto mb-14 h-px w-20 origin-left bg-[#F59E0B]/55"
        />

        <motion.blockquote
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1 }}
        >
          <p className="font-serif text-4xl font-light italic leading-relaxed text-[#E8DCC8] md:text-5xl lg:text-6xl">
            &ldquo;The world is a book, and those who do not travel read only
            one page.&rdquo;
          </p>
          <footer className="mt-10">
            <p className="font-mono text-[11px] tracking-[0.3em] text-[#A08060]">
              — SAINT AUGUSTINE
            </p>
          </footer>
        </motion.blockquote>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mx-auto mt-14 h-px w-20 origin-right bg-[#F59E0B]/55"
        />
      </div>
    </section>
  );
}
