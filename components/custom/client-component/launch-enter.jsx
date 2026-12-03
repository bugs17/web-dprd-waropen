"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Loader, RotateCcw } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import ThemeToggle from "./theme-toggle";

const LaunchEnter = () => {
  const [started, setStarted] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [sending, setSending] = useState(false);

  const refresh = async () => {
    try {
      const res = await fetch("/api/launch-signal", { cache: "no-store" });
      const data = await res.json();
      setStarted(Boolean(data?.started));
    } catch (error) {
      console.error("Gagal membaca status peluncuran", error);
    }
  };

  useEffect(() => {
    refresh();
    const poll = setInterval(refresh, 1000);
    return () => clearInterval(poll);
  }, []);

  const sendAction = async (action) => {
    setSending(true);
    try {
      const res = await fetch("/api/launch-signal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      const data = await res.json();
      setStarted(Boolean(data?.started));
    } catch (error) {
      console.error("Gagal mengirim sinyal peluncuran", error);
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="relative min-h-[100dvh] overflow-hidden bg-app-bg text-app-ink">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:18px_28px]" />
      <div className="absolute left-[-80px] top-10 h-[260px] w-[260px] rounded-full bg-[#c93d2a] opacity-20 blur-[100px]" />
      <div className="absolute right-[-60px] bottom-10 h-[260px] w-[260px] rounded-full bg-amber-400 opacity-20 blur-[100px]" />

      <div className="relative z-10 mx-auto flex min-h-[100dvh] max-w-md flex-col px-6 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Logo DPRK Waropen"
              width={44}
              height={44}
              className="h-11 w-11 object-contain"
              priority
            />
            <div className="leading-tight">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-app-gold">
                Pengendali
              </p>
              <p className="text-sm text-app-muted">Peluncuran website</p>
            </div>
          </div>
          <ThemeToggle />
        </div>

        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <p className="mb-8 max-w-xs text-sm text-app-muted">
            Tekan tombol bundar untuk memulai hitungan mundur di layar
            peluncuran.
          </p>

          <button
            type="button"
            disabled={started || sending}
            onClick={() => setConfirmOpen(true)}
            aria-label="Mulai peluncuran"
            className={`relative flex h-52 w-52 items-center justify-center rounded-full border-4 transition ${
              started
                ? "border-app-line bg-muted text-app-muted"
                : "border-amber-400 bg-gradient-to-br from-amber-500 to-orange-400 text-white shadow-[0_0_40px_rgba(245,158,11,0.45)] active:scale-95"
            }`}
          >
            {sending ? (
              <Loader className="h-8 w-8 animate-spin" />
            ) : (
              <span className="text-lg font-semibold uppercase tracking-[0.18em]">
                {started ? "Berjalan" : "Mulai"}
              </span>
            )}
          </button>

          {started && (
            <button
              type="button"
              disabled={sending}
              onClick={() => sendAction("reset")}
              className="mt-8 inline-flex items-center gap-2 text-sm text-app-muted hover:text-app-gold"
            >
              <RotateCcw size={14} />
              Reset untuk latihan
            </button>
          )}
        </div>
      </div>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Mulai peluncuran?</AlertDialogTitle>
            <AlertDialogDescription>
              Setelah dikonfirmasi, layar peluncuran akan menghitung mundur
              dari 5 ke 1, lalu membuka beranda website.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="cursor-pointer">Batal</AlertDialogCancel>
            <AlertDialogAction
              className="cursor-pointer bg-amber-600 text-white hover:bg-amber-700"
              onClick={() => sendAction("start")}
            >
              Ya, mulai
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  );
};

export default LaunchEnter;
