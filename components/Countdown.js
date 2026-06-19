"use client";

import { useState, useEffect } from "react";

export default function Countdown({ target }) {
  const [now, setNow] = useState(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const t = target instanceof Date ? target.getTime() : new Date(target).getTime();
  const diff = now === null ? 0 : Math.max(0, t - now);
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  const pad = (n) => String(n).padStart(2, "0");
  const parts = [
    { label: "Hari", value: pad(days) },
    { label: "Jam", value: pad(hours) },
    { label: "Menit", value: pad(minutes) },
    { label: "Detik", value: pad(seconds) },
  ];

  return (
    <div className="flex gap-3 sm:gap-5">
      {parts.map((p) => (
        <div
          key={p.label}
          className="flex min-w-[68px] flex-col items-center rounded-2xl border border-gold/30 bg-white/70 px-3 py-4 shadow-sm backdrop-blur"
        >
          <span className="font-display text-3xl text-gold sm:text-4xl">{p.value}</span>
          <span className="mt-1 text-[11px] uppercase tracking-widest text-ink/60">{p.label}</span>
        </div>
      ))}
    </div>
  );
}
