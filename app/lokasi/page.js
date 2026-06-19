"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { wedding } from "@/data/wedding";

const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } };
const trans = { duration: 0.7, ease: "easeOut" };
const btnHover = { scale: 1.05 };
const btnTap = { scale: 0.95 };

export default function LokasiPage() {
  return (
    <main className="min-h-screen bg-ivory font-body text-ink">
      <section className="mx-auto flex max-w-2xl flex-col items-center px-6 py-16 text-center">
        <motion.p
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={trans}
          className="text-xs uppercase tracking-[0.4em] text-gold"
        >
          Lokasi Acara
        </motion.p>
        <motion.h1
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={trans}
          className="mt-4 font-display text-4xl text-ink sm:text-5xl"
        >
          {wedding.venue.name}
        </motion.h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/70">
          {wedding.venue.address}
        </p>

        <div className="mt-8 w-full overflow-hidden rounded-3xl border border-gold/20 shadow-lg">
          <iframe
            title="Peta Lokasi Acara"
            src={wedding.venue.mapsEmbed}
            className="h-72 w-full sm:h-96"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <motion.a
          href={wedding.venue.mapsLink}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={btnHover}
          whileTap={btnTap}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-sage px-8 py-4 text-sm font-semibold text-ivory shadow-lg"
        >
          📍 Petunjuk Arah (Google Maps)
        </motion.a>

        <div className="mt-12 grid w-full gap-5 sm:grid-cols-2">
          {wedding.events.map((e) => (
            <div
              key={e.title}
              className="rounded-3xl border border-gold/20 bg-white/70 p-6 text-left shadow-sm"
            >
              <h3 className="font-display text-2xl text-gold">{e.title}</h3>
              <p className="mt-2 text-sm text-ink/70">{wedding.dateText}</p>
              <p className="text-sm text-ink/70">{e.time}</p>
              <p className="mt-2 text-sm text-ink/70">{e.place}</p>
            </div>
          ))}
        </div>

        <Link
          href="/"
          className="mt-12 text-xs uppercase tracking-widest text-ink/50 underline-offset-4 hover:underline"
        >
          ← Kembali ke Undangan
        </Link>
      </section>
    </main>
  );
}
