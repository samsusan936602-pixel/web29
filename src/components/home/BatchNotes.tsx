"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const notes = [
  {
    number: "01",
    eyebrow: "Begin here · 8 min",
    title: "Your first small-batch setup, without the guesswork.",
    copy: "A practical route through the tools, space, and habits that matter first.",
    href: "/learn/beginner-guide",
  },
  {
    number: "02",
    eyebrow: "Process · 6 min",
    title: "Better readings, cleaner decisions.",
    copy: "Use temperature and gravity as useful signals rather than isolated numbers.",
    href: "/learn/brewing-tips",
  },
  {
    number: "03",
    eyebrow: "Workspace · 5 min",
    title: "Build a brewing bench that stays usable.",
    copy: "Arrange a small workspace around the sequence of the batch.",
    href: "/learn/setup-ideas",
  },
];

export default function BatchNotes() {
  return (
    <section
      aria-labelledby="batch-notes-title"
      className="border-b border-[#C9C0B2] bg-[#E9E2D6] py-20 text-[#172B31] lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#A9472B]">
              Batch notes / issue 04
            </p>
            <h2
              id="batch-notes-title"
              className="mt-4 font-serif text-[clamp(3rem,5vw,5.4rem)] leading-[0.9] tracking-[-0.055em]"
            >
              Knowledge for
              <em className="ml-3 font-normal text-[#A9472B]">the workbench.</em>
            </h2>
          </div>
          <Link
            href="/learn"
            className="group inline-flex items-center gap-3 self-start border-b border-[#172B31]/40 pb-1 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors hover:border-[#A9472B] hover:text-[#A9472B] md:self-auto"
          >
            Open the journal
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid border-l border-t border-[#BCB3A5] lg:grid-cols-2">
          {notes.map((note, index) => (
            <motion.article
              key={note.href}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.07, duration: 0.45 }}
              className={`group border-b border-r border-[#BCB3A5] bg-[#F3EEE3] ${
                index === 0 ? "lg:row-span-2" : ""
              }`}
            >
              <Link
                href={note.href}
                className={`flex h-full flex-col p-6 sm:p-8 ${
                  index === 0 ? "min-h-[420px] lg:min-h-[520px]" : "min-h-[250px]"
                }`}
              >
                <div className="flex items-center justify-between gap-4 font-mono text-[9px] font-bold uppercase tracking-[0.15em]">
                  <span className="text-[#A9472B]">{note.eyebrow}</span>
                  <span className="text-[#7A817D]">{note.number}</span>
                </div>
                <div className="mt-auto pt-16">
                  <h3
                    className={`max-w-3xl font-serif leading-[1.02] tracking-[-0.04em] transition-colors group-hover:text-[#A9472B] ${
                      index === 0
                        ? "text-[clamp(2.7rem,4.8vw,5.2rem)]"
                        : "text-[clamp(2rem,3vw,3.2rem)]"
                    }`}
                  >
                    {note.title}
                  </h3>
                  <div className="mt-6 flex items-end justify-between gap-6 border-t border-[#C9C0B2] pt-5">
                    <p className="max-w-xl text-sm leading-6 text-[#5A686B]">
                      {note.copy}
                    </p>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-[#A9472B] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
