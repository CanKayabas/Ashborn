"use client";

import { useEffect, useRef, useState } from "react";
import { useAshbornStore } from "@/lib/store";
import { createGameEngine, type GameEngineHandle } from "@/game/engine";

export default function GameScreen() {
  const character = useAshbornStore((s) => s.character);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<GameEngineHandle | null>(null);
  const [tipVisible, setTipVisible] = useState(true);

  useEffect(() => {
    if (!canvasRef.current || !character) return;
    engineRef.current = createGameEngine(canvasRef.current, character);

    const tipTimer = setTimeout(() => setTipVisible(false), 4000);

    return () => {
      engineRef.current?.stop();
      engineRef.current = null;
      clearTimeout(tipTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [character]);

  if (!character) return null;

  return (
    <section className="absolute inset-0">
      <canvas ref={canvasRef} className="absolute inset-0 z-[2] h-full w-full" />
      <div className="pointer-events-none absolute inset-0 z-[3] font-mono">
        <div className="hud-panel absolute left-[18px] top-[18px] w-[230px] p-3.5">
          <div className="font-display text-[15px] tracking-[0.04em] text-bone">{character.name}</div>
          <div className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-emberHot">{character.className}</div>
          <div className="bar-outer mt-2">
            <div className="bar-inner hp" style={{ width: "100%" }} />
          </div>
          <div className="mt-1 text-[8.5px] uppercase tracking-[0.12em] text-smoke">can</div>
          <div className="bar-outer mt-2">
            <div className="bar-inner sp" style={{ width: "100%" }} />
          </div>
          <div className="mt-1 text-[8.5px] uppercase tracking-[0.12em] text-smoke">dayanıklılık</div>
        </div>

        <div className="hud-panel absolute right-[18px] top-[18px] h-[120px] w-[120px] rounded-full">
          <div
            className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emberHot"
            style={{ boxShadow: "0 0 6px #ffb347" }}
          />
        </div>

        <div className="absolute bottom-[18px] left-1/2 flex -translate-x-1/2 gap-1.5">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="hud-panel relative h-[52px] w-[52px]">
              <div className="absolute left-[5px] top-[3px] text-[9px] text-smoke">{n}</div>
            </div>
          ))}
        </div>

        <div className="absolute bottom-4 right-[18px] text-[10px] uppercase tracking-[0.1em] text-smoke opacity-55">
          bölüm 1 — temel sistemler
        </div>

        <div
          className="hud-panel absolute left-1/2 top-6 -translate-x-1/2 px-[18px] py-2 font-body text-[13px] italic text-bone transition-opacity duration-1000"
          style={{ opacity: tipVisible ? 1 : 0 }}
        >
          hareket için W A S D
        </div>
      </div>
    </section>
  );
}
