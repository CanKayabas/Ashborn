"use client";

import { useEffect, useRef, useState } from "react";
import { useAshbornStore } from "@/lib/store";

const LOAD_TIPS = [
  "Kül altında bile bir ateş hala yanabilir.",
  "Ashborn'da her yara bir hikaye bırakır.",
  "Zayıf olan kalmaz; sadece küle döner.",
  "Bazı yollar sadece geceleri görünür.",
  "Hayatta kalmak seçim değil, alışkanlıktır.",
  "Sancağını taşı, adını unutturma.",
];

export default function LoadingScreen() {
  const setScreen = useAshbornStore((s) => s.setScreen);
  const [progress, setProgress] = useState(0);
  const [tipIndex, setTipIndex] = useState(0);
  const [tipVisible, setTipVisible] = useState(true);
  const doneRef = useRef(false);

  useEffect(() => {
    const progInterval = setInterval(() => {
      setProgress((p) => {
        if (doneRef.current) return p;
        const next = p + 4 + Math.random() * 10;
        if (next >= 100) {
          doneRef.current = true;
          clearInterval(progInterval);
          setTimeout(() => setScreen("auth"), 500);
          return 100;
        }
        return next;
      });
    }, 260);

    const tipInterval = setInterval(() => {
      setTipVisible(false);
      setTimeout(() => {
        setTipIndex((i) => (i + 1) % LOAD_TIPS.length);
        setTipVisible(true);
      }, 350);
    }, 1500);

    return () => {
      clearInterval(progInterval);
      clearInterval(tipInterval);
    };
  }, [setScreen]);

  return (
    <section className="flex h-full w-full flex-col items-center justify-center">
      <div className="text-center">
        <div className="eyebrow mb-2">bir kül dünyası</div>
        <h1 className="flicker-title font-display text-[clamp(48px,9vw,96px)] font-black tracking-[0.14em] text-bone">
          ASHBORN
        </h1>
        <div className="mt-1 font-mono text-xs uppercase tracking-[0.4em] text-smoke">
          yeniden doğuş yakında başlıyor
        </div>
      </div>

      <div className="loadbar-outer mx-auto mt-12 mb-3.5">
        <div className="loadbar-inner" style={{ width: `${progress}%` }} />
      </div>
      <div className="font-mono text-xs text-smoke">{Math.floor(progress)}%</div>
      <div
        className="mt-7 min-h-[18px] max-w-[480px] text-center font-body text-[13px] italic text-smoke transition-opacity duration-400"
        style={{ opacity: tipVisible ? 1 : 0 }}
      >
        {LOAD_TIPS[tipIndex]}
      </div>
    </section>
  );
}
