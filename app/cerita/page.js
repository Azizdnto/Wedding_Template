"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { wedding } from "@/data/wedding";

const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } };
const trans = { duration: 0.7, ease: "easeOut" };
const viewportOnce = { once: true, amount: 0.3 };

export default function CeritaPage() {
  return (
    <main className="min-h-screen bg-ivory font-body text-ink">
      <section className="mx-auto max-w-3xl px-6 py-16">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">
            Perjalanan Cinta
          </p>
          <h1 className="mt-4 font-display text-4xl text-ink sm:text-5xl">
            Kisah Kami
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink/60">
            Dari pertemuan pertama hingga menuju pelaminan &mdash; inilah
            perjalanan kami.
          </p>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-4 top-0 h-full w-px bg-gold/30 sm:left-1/2" />

          <div className="space-y-12">
            {wedding.story.map((s, i) => {
              const isLeft = i % 2 === 0;
              const sideClass = isLeft
                ? "sm:pr-[calc(50%+2rem)]"
                : "sm:pl-[calc(50%+2rem)]";
              return (
                <motion.div
                  key={s.title}
                  initial="hidden"
                  whileInView="show"
                  viewport={viewportOnce}
                  variants={fadeUp}
                  transition={trans}
                  className="relative pl-12 sm:pl-0"
                >
                  <span className="absolute left-4 top-3 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-gold ring-4 ring-ivory sm:left-1/2" />
                  <div className={sideClass}>
                    <div className="overflow-hidden rounded-3xl border border-gold/20 bg-white/70 shadow-sm">
                      <div className="aspect-[16/10] overflow-hidden">
                        <img
                          src={s.photo}
                          alt={s.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="p-6">
                        <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                          {s.year}
                        </p>
                        <h3 className="mt-2 font-display text-2xl text-ink">
                          {s.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-ink/70">
                          {s.text}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/lokasi"
            className="inline-block rounded-full bg-sage px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-ivory shadow-lg transition hover:scale-105"
          >
            📍 Lihat Lokasi Acara
          </Link>
          <div className="mt-6">
            <Link
              href="/"
              className="text-xs uppercase tracking-widest text-ink/50 underline-offset-4 hover:underline"
            >
              ← Kembali ke Undangan
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
