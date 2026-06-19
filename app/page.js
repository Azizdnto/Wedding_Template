"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { wedding } from "@/data/wedding";
import Countdown from "@/components/Countdown";

const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } };
const fadeTrans = { duration: 0.7, ease: "easeOut" };
const viewportOnce = { once: true, amount: 0.25 };

const coverExit = { opacity: 0, scale: 1.05 };
const coverTrans = { duration: 0.8, ease: "easeInOut" };

const btnHover = { scale: 1.06 };
const btnTap = { scale: 0.94 };

const heroBg = { backgroundImage: "url(" + wedding.hero + ")" };

function Reveal({ children, className }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={fadeUp}
      transition={fadeTrans}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  // Kunci scroll selama cover masih tampil.
  useEffect(() => {
    if (typeof document === "undefined") return undefined;
    document.body.style.overflow = opened ? "auto" : "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [opened]);

  const handleOpen = useCallback(() => {
    setOpened(true);
    const a = audioRef.current;
    if (a) {
      a.volume = 0.5;
      a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  }, []);

  const toggleMusic = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) {
      a.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      a.pause();
      setPlaying(false);
    }
  }, []);

  return (
    <main className="relative min-h-screen bg-ivory font-body text-ink">
      <audio ref={audioRef} src={wedding.music} loop preload="auto" />

      <AnimatePresence>
        {!opened && (
          <motion.div
            exit={coverExit}
            transition={coverTrans}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-sage via-sage to-ink px-6 text-center text-ivory"
          >
            <p className="font-body text-xs uppercase tracking-[0.45em] text-ivory/80">
              The Wedding Of
            </p>
            <h1 className="mt-6 font-display text-5xl leading-tight sm:text-6xl">
              {wedding.groom.name}
              <span className="mx-3 text-gold">&amp;</span>
              {wedding.bride.name}
            </h1>
            <div className="my-8 h-px w-24 bg-ivory/40" />
            <p className="font-body text-sm tracking-[0.25em] text-ivory/90">
              {wedding.dateText}
            </p>
            <motion.button
              onClick={handleOpen}
              whileHover={btnHover}
              whileTap={btnTap}
              className="mt-12 rounded-full bg-ivory px-10 py-4 font-body text-xs font-semibold uppercase tracking-[0.2em] text-ink shadow-xl"
            >
              ✦ Buka Undangan
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
        <div className="absolute inset-0 bg-cover bg-center" style={heroBg} />
        <div className="absolute inset-0 bg-ink/45" />
        <div className="relative z-10 text-ivory">
          <p className="text-xs uppercase tracking-[0.45em] text-ivory/80">
            The Wedding Of
          </p>
          <h1 className="mt-6 font-display text-6xl leading-none text-shadow-soft sm:text-7xl">
            {wedding.groom.name}
            <span className="mx-3 text-gold">&amp;</span>
            {wedding.bride.name}
          </h1>
          <p className="mt-6 font-body tracking-[0.3em] text-ivory/90">
            {wedding.dateText}
          </p>
        </div>
      </section>

      <Reveal className="mx-auto max-w-2xl px-6 py-20 text-center">
        <p className="font-display text-2xl text-gold">بسم الله الرحمن الرحيم</p>
        <p className="mt-6 text-base leading-relaxed text-ink/75">
          Assalamu&apos;alaikum Warahmatullahi Wabarakatuh
        </p>
        <p className="mt-4 text-sm leading-relaxed text-ink/60">
          Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud mengundang
          Bapak/Ibu/Saudara/i untuk hadir dan memberikan doa restu di hari
          bahagia kami.
        </p>
        <p className="mt-8 font-display text-lg italic leading-relaxed text-ink/70">
          {wedding.quote}
        </p>
      </Reveal>

      <section className="bg-cream/50 px-6 py-20">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Mempelai</p>
          <div className="mt-12 grid gap-12 sm:grid-cols-2">
            {[wedding.groom, wedding.bride].map((p, i) => (
              <div key={p.full} className="flex flex-col items-center">
                <div className="h-56 w-56 overflow-hidden rounded-full border-4 border-gold/30 shadow-lg">
                  <img
                    src={i === 0 ? "/photos/grum.png" : "/photos/bridge.jpeg"}
                    alt={p.full}
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="mt-6 font-display text-3xl text-ink">{p.full}</h3>
                <p className="mt-2 text-sm text-ink/60">{p.parents}</p>
                <a
                  href={"https://instagram.com/" + p.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 text-sm text-sage hover:underline"
                >
                  @{p.instagram}
                </a>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="px-6 py-20 text-center">
        <Reveal className="mx-auto max-w-2xl">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">
            Perjalanan Cinta
          </p>
          <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl">
            Kisah Kami
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink/60">
            Setiap pertemuan punya cerita. Ikuti perjalanan kami dari awal
            berjumpa hingga menuju pelaminan.
          </p>
          <Link
            href="/cerita"
            className="mt-8 inline-block rounded-full border border-gold/40 px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold transition hover:bg-gold hover:text-ivory"
          >
            💕 Baca Kisah Kami
          </Link>
        </Reveal>
      </section>

      <section className="px-6 py-20 text-center">
        <Reveal className="mx-auto max-w-2xl">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">
            Menuju Hari Bahagia
          </p>
          <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl">
            {wedding.dateText}
          </h2>
          <div className="mt-10 flex justify-center">
            <Countdown target={wedding.date} />
          </div>
        </Reveal>
      </section>

      <section className="bg-cream/50 px-6 py-20">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Acara</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {wedding.events.map((e) => (
              <div
                key={e.title}
                className="rounded-3xl border border-gold/20 bg-white/70 p-8 shadow-sm"
              >
                <h3 className="font-display text-2xl text-gold">{e.title}</h3>
                <p className="mt-4 text-sm text-ink/70">{wedding.dateText}</p>
                <p className="text-sm text-ink/70">{e.time}</p>
                <p className="mt-2 text-sm text-ink/70">{e.place}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="px-6 py-20 text-center">
        <Reveal className="mx-auto max-w-4xl">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Galeri</p>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {wedding.gallery.map((src, i) => (
              <div
                key={src}
                className="aspect-[3/4] overflow-hidden rounded-2xl shadow-sm"
              >
                <img
                  src={src}
                  alt={"Galeri " + (i + 1)}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="bg-gradient-to-b from-sage to-ink px-6 py-24 text-center text-ivory">
        <Reveal className="mx-auto max-w-xl">
          <h2 className="font-display text-3xl sm:text-4xl">Lokasi Acara</h2>
          <p className="mt-4 text-ivory/80">{wedding.venue.name}</p>
          <p className="mt-1 text-sm text-ivory/70">{wedding.venue.address}</p>
          <Link
            href="/lokasi"
            className="mt-10 inline-block rounded-full bg-ivory px-10 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink shadow-xl transition hover:scale-105"
          >
            📍 Lihat Lokasi &amp; Petunjuk Arah
          </Link>
        </Reveal>
      </section>

      <footer className="bg-ink px-6 py-12 text-center text-ivory/70">
        <p className="font-display text-2xl text-ivory">
          {wedding.groom.name} &amp; {wedding.bride.name}
        </p>
        <p className="mt-3 text-xs tracking-widest">
          Terima kasih atas doa &amp; restu Anda 🤍
        </p>
      </footer>

      {opened && (
        <button
          onClick={toggleMusic}
          aria-label="Putar atau hentikan musik"
          className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-sage text-lg text-ivory shadow-lg"
        >
          {playing ? "🔊" : "🔇"}
        </button>
      )}
    </main>
  );
}
