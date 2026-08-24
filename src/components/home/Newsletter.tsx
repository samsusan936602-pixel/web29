"use client";

import { type FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

export default function Newsletter() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      aria-labelledby="batch-list-title"
      className="bg-[#A9472B] py-14 text-[#FFF8ED] lg:py-18"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45 }}
        className="mx-auto grid max-w-[1440px] gap-9 px-4 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-end lg:px-10"
      >
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#F2C5B2]">
            Notes from the bench
          </p>
          <h2
            id="batch-list-title"
            className="mt-4 max-w-2xl font-serif text-[clamp(3rem,5.3vw,5.8rem)] leading-[0.88] tracking-[-0.055em]"
          >
            Make the next batch count.
          </h2>
        </div>

        <div>
          <p className="max-w-2xl text-sm leading-7 text-[#FFE5D7]">
            Monthly brewing notes, useful tools, and practical ideas for a
            clearer process. Kept concise on purpose.
          </p>

          {submitted ? (
            <div
              role="status"
              className="mt-6 flex min-h-14 items-center gap-3 border border-[#FFD8C7]/55 bg-[#8C371F] px-5 py-4 text-sm font-bold"
            >
              <Check className="h-4 w-4" />
              Thanks — we&apos;ll keep the notes useful.
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-6 flex flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="batch-list-email" className="sr-only">
                Email address
              </label>
              <input
                id="batch-list-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="Your email address"
                className="min-h-14 min-w-0 flex-1 border border-transparent bg-[#FFF8ED] px-5 text-sm text-[#172B31] placeholder:text-[#78817D] focus:border-[#172B31] focus:outline-none"
              />
              <button
                type="submit"
                className="group inline-flex min-h-14 items-center justify-center gap-3 bg-[#172B31] px-6 text-[11px] font-bold uppercase tracking-[0.12em] text-[#F4EDDF] transition-colors hover:bg-[#0F2227]"
              >
                Join the batch list
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </section>
  );
}
