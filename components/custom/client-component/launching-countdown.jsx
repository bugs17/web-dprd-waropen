"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import ThemeToggle from "./theme-toggle";

const POLL_MS = 400;
const COUNTDOWN_SECONDS = 5;
const STEP_MS = 1500; // Jeda per angka (ms): 1500 = 1.5 detik, 2000 = 2 detik
const SOUND_SRC = "/sound.m4a";

function getCount(startedAt) {
  if (!startedAt) return null;

  const elapsed = Date.now() - startedAt;
  const remaining = COUNTDOWN_SECONDS - Math.floor(elapsed / STEP_MS);

  if (remaining <= 0) return 0;
  return remaining;
}

const LaunchingCountdown = () => {
  const router = useRouter();
  const [startedAt, setStartedAt] = useState(null);
  const [count, setCount] = useState(null);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const audioRef = useRef(null);
  const lastPlayedCountRef = useRef(null);

  useEffect(() => {
    const audio = new Audio(SOUND_SRC);
    audio.preload = "auto";
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    let poll = null;

    const readSignal = async () => {
      try {
        const res = await fetch("/api/launch-signal", { cache: "no-store" });
        const data = await res.json();
        if (!cancelled && data?.started && data.startedAt) {
          setStartedAt((prev) =>
            prev === data.startedAt ? prev : data.startedAt
          );
        }
      } catch (error) {
        console.error("Gagal membaca sinyal peluncuran", error);
      }
    };

    readSignal();
    poll = setInterval(readSignal, POLL_MS);

    return () => {
      cancelled = true;
      if (poll) clearInterval(poll);
    };
  }, []);

  useEffect(() => {
    if (!startedAt) return;

    lastPlayedCountRef.current = null;
    let redirected = false;
    let timer = null;

    const tick = () => {
      const next = getCount(startedAt);
      setCount(next);

      if (next === 0 && !redirected) {
        redirected = true;
        if (timer) clearInterval(timer);
        router.replace("/");
        router.refresh();
      }
    };

    tick();
    timer = setInterval(tick, 100);

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [startedAt, router]);

  const isCounting = Boolean(startedAt && count > 0);

  useEffect(() => {
    if (!isCounting || !soundEnabled) return;
    if (typeof count !== "number" || count <= 0) return;
    if (lastPlayedCountRef.current === count) return;

    lastPlayedCountRef.current = count;

    const audio = audioRef.current;
    if (!audio) return;

    audio.currentTime = 0;
    audio.play().catch((err) => {
      console.warn("Audio gagal diputar:", err);
    });
  }, [count, isCounting, soundEnabled]);

  const handleToggleSound = () => {
    const nextEnabled = !soundEnabled;
    setSoundEnabled(nextEnabled);

    if (nextEnabled && audioRef.current) {
      audioRef.current
        .play()
        .then(() => {
          audioRef.current.pause();
          audioRef.current.currentTime = 0;
        })
        .catch(() => {});
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-app-bg text-app-ink">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:18px_28px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_20%,#000_70%,transparent_100%)]" />
      <div className="absolute left-[-80px] top-20 h-[340px] w-[340px] rounded-full bg-[#c93d2a] opacity-20 blur-[110px]" />
      <div className="absolute right-[-60px] bottom-10 h-[340px] w-[340px] rounded-full bg-amber-400 opacity-20 blur-[110px]" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-app-surface/70 to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col px-5 py-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Logo DPRK Waropen"
              width={52}
              height={52}
              className="h-12 w-12 object-contain lg:h-14 lg:w-14"
              priority
            />
            <div className="leading-tight">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-app-gold">
                DPRK Waropen
              </p>
              <p className="text-sm text-app-muted">Website Resmi</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleSound}
              aria-label={soundEnabled ? "Matikan suara" : "Aktifkan suara"}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-app-line bg-app-surface/80 text-app-ink transition hover:border-app-gold hover:text-app-gold"
            >
              {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>
            <ThemeToggle />
          </div>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
          <AnimatePresence mode="wait">
            {isCounting ? (
              <motion.div
                key={count}
                initial={{ opacity: 0, scale: 0.55 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.2 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="flex flex-col items-center"
              >
                <p className="mb-4 text-sm uppercase tracking-[0.28em] text-app-gold">
                  Peluncuran
                </p>
                <p className="font-mono text-[28vw] font-semibold leading-none text-app-gold sm:text-[22vw] lg:text-[180px]">
                  {count}
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="waiting"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center"
              >
                <span className="mb-4 rounded-full border border-app-line bg-app-surface/80 px-4 py-1 text-xs font-medium uppercase tracking-[0.22em] text-app-gold">
                  Acara Peluncuran
                </span>
                <h1 className="max-w-3xl font-[family-name:var(--font-lora)] text-4xl italic leading-tight lg:text-6xl">
                  Suara Rakyat, Tugas Kami
                </h1>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-app-muted lg:text-base">
                  Layar ini menunggu sinyal dari perangkat pengendali.
                  Hitungan mundur akan dimulai setelah tombol peluncuran
                  dikonfirmasi.
                </p>
                <div className="mt-10 flex items-center gap-3 text-app-gold">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-app-gold" />
                  <span className="text-sm uppercase tracking-[0.18em]">
                    Menunggu sinyal
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
};

export default LaunchingCountdown;