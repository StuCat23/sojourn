"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (email) setSubmitted(true);
  }

  return (
    <section id="waitlist" className="bg-[#111009] py-32 md:py-48">
      <div className="mx-auto max-w-xl px-6 text-center md:px-14">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-4 font-mono text-[11px] tracking-[0.25em] text-[#F59E0B]">
            COMING SOON
          </p>
          <h2 className="font-serif text-5xl font-light italic text-[#E8DCC8] md:text-6xl">
            Be the first to
            <br />
            remember.
          </h2>
          <p className="mx-auto mt-6 max-w-xs font-sans text-sm leading-relaxed text-[#A08060]">
            Sojourn is in development. Leave your email and we&apos;ll reach
            out the moment it&apos;s ready.
          </p>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="mt-10 border border-[#F59E0B]/28 bg-[#F59E0B]/5 px-8 py-7"
            >
              <p className="font-serif text-2xl italic text-[#E8DCC8]">
                You&apos;re on the list.
              </p>
              <p className="mt-1.5 font-mono text-[10px] tracking-[0.25em] text-[#A08060]">
                WE&apos;LL BE IN TOUCH.
              </p>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-10 flex flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 border border-[#E8DCC8]/12 bg-[#1A1208] px-5 py-4 font-sans text-sm text-[#E8DCC8] placeholder:text-[#A08060]/45 focus:border-[#F59E0B]/45 focus:outline-none"
              />
              <button
                type="submit"
                className="group flex items-center justify-center gap-2 bg-[#F59E0B] px-8 py-4 font-sans text-[12px] font-medium tracking-[0.18em] text-[#0D0D0D] transition-colors hover:bg-[#D97706]"
              >
                RESERVE MY SPOT
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </form>
          )}

          <p className="mt-5 font-mono text-[9px] tracking-[0.22em] text-[#A08060]/40">
            NO SPAM. UNSUBSCRIBE ANYTIME.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
