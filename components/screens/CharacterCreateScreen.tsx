"use client";

import { useEffect, useRef, useState } from "react";
import { useAshbornStore, type CharacterStats } from "@/lib/store";
import { setCharacter as saveCharacter } from "@/lib/storage";
import { CLASSES, SWATCHES } from "@/lib/classes";
import Panel from "@/components/ui/Panel";
import Button from "@/components/ui/Button";

const STAT_LABELS: Record<keyof CharacterStats, string> = {
  guc: "Güç",
  cevik: "Çeviklik",
  day: "Dayanıklılık",
  zeka: "Zeka",
};

function drawPreview(canvas: HTMLCanvasElement, classId: string | null, accent: string) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const W = canvas.width;
  const H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const cls = CLASSES.find((c) => c.id === classId);
  const bodyColor = cls ? cls.color : "#3a3128";
  const cx = W / 2;
  const groundY = H * 0.86;

  ctx.fillStyle = "rgba(0,0,0,.5)";
  ctx.beginPath();
  ctx.ellipse(cx, groundY + 6, 34, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#221c17";
  ctx.fillRect(cx - 16, groundY - 60, 12, 60);
  ctx.fillRect(cx + 4, groundY - 60, 12, 60);

  ctx.fillStyle = bodyColor;
  ctx.beginPath();
  ctx.moveTo(cx - 26, groundY - 70);
  ctx.arcTo(cx - 26, groundY - 140, cx, groundY - 150, 26);
  ctx.arcTo(cx + 26, groundY - 140, cx + 26, groundY - 70, 26);
  ctx.lineTo(cx + 26, groundY - 70);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = accent;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(cx - 24, groundY - 130);
  ctx.lineTo(cx + 20, groundY - 85);
  ctx.stroke();

  ctx.fillStyle = "#c9a988";
  ctx.beginPath();
  ctx.arc(cx, groundY - 165, 18, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx + 30, groundY - 60);
  ctx.lineTo(cx + 30, groundY - 155);
  ctx.stroke();
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(cx + 30, groundY - 158, 5, 0, Math.PI * 2);
  ctx.fill();
}

export default function CharacterCreateScreen() {
  const currentUser = useAshbornStore((s) => s.currentUser);
  const setCharacter = useAshbornStore((s) => s.setCharacter);
  const setScreen = useAshbornStore((s) => s.setScreen);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [name, setName] = useState("");
  const [classId, setClassId] = useState<string | null>(null);
  const [accent, setAccent] = useState(SWATCHES[0]);
  const [stats, setStats] = useState<CharacterStats>({ guc: 5, cevik: 5, day: 5, zeka: 5 });
  const [pool, setPool] = useState(10);
  const [error, setError] = useState("");

  useEffect(() => {
    if (canvasRef.current) drawPreview(canvasRef.current, classId, accent);
  }, [classId, accent]);

  const selectedClass = CLASSES.find((c) => c.id === classId);

  function adjustStat(key: keyof CharacterStats, dir: 1 | -1) {
    if (dir === 1 && pool <= 0) return;
    if (dir === -1 && stats[key] <= 5) return;
    setStats((s) => ({ ...s, [key]: s[key] + dir }));
    setPool((p) => p - dir);
  }

  function handleCreate() {
    if (!name || name.trim().length < 2) return setError("Bir isim gir.");
    if (!classId || !selectedClass) return setError("Bir sınıf seç.");
    if (!currentUser) return setError("Oturum bulunamadı, lütfen tekrar giriş yap.");

    const character = {
      name: name.trim(),
      classId: selectedClass.id,
      className: selectedClass.name,
      color: selectedClass.color,
      accent,
      stats,
      level: 1,
      createdAt: Date.now(),
    };

    saveCharacter(currentUser, character);
    setCharacter(character);
    setScreen("game");
  }

  return (
    <section className="flex h-full w-full items-stretch justify-center">
      <Panel className="m-auto grid h-[min(760px,92vh)] w-[min(1180px,94vw)] grid-cols-1 md:grid-cols-[360px_1fr]">
        <div className="flex flex-col items-center justify-center gap-[18px] border-b border-ashBorder p-7 md:border-b-0 md:border-r">
          <div className="eyebrow">önizleme</div>
          <canvas
            ref={canvasRef}
            width={240}
            height={280}
            style={{ background: "radial-gradient(ellipse at center, rgba(232,84,42,.08), transparent 70%)" }}
          />
          <div className="min-h-[26px] text-center font-display text-xl tracking-[0.06em] text-emberHot">
            {selectedClass ? selectedClass.name : "Bir sınıf seç"}
          </div>
          <div className="min-h-[52px] max-w-[280px] text-center font-body text-[12.5px] italic leading-relaxed text-smoke">
            {selectedClass ? selectedClass.desc : "Küllerden doğan her karakterin bir yolu vardır."}
          </div>
        </div>

        <div className="overflow-y-auto p-8">
          <h2 className="mb-[22px] font-display text-[22px] tracking-[0.08em]">Karakterini Yarat</h2>

          <div className="mb-[26px]">
            <label className="field-label">İsim</label>
            <input
              className="field-input"
              type="text"
              maxLength={18}
              placeholder="Karakterinin adı"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="mb-[26px]">
            <label className="field-label mb-2.5">Sınıf</label>
            <div className="grid grid-cols-2 gap-2.5">
              {CLASSES.map((c) => (
                <div
                  key={c.id}
                  className={`class-card ${classId === c.id ? "selected" : ""}`}
                  onClick={() => setClassId(c.id)}
                >
                  <div className="font-display text-sm tracking-[0.03em]" style={{ color: c.color }}>
                    {c.name}
                  </div>
                  <div className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.06em] text-smoke">{c.tag}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-[26px]">
            <label className="field-label mb-2.5">Nitelikler</label>
            <div>
              {(Object.keys(stats) as (keyof CharacterStats)[]).map((key) => (
                <div key={key} className="flex items-center justify-between border-b border-ashLight py-2 last:border-b-0">
                  <div className="font-mono text-xs uppercase tracking-[0.08em] text-bone">{STAT_LABELS[key]}</div>
                  <div className="flex items-center gap-3">
                    <button className="stat-btn" disabled={stats[key] <= 5} onClick={() => adjustStat(key, -1)}>
                      -
                    </button>
                    <div className="w-[22px] text-center font-mono text-[15px] text-emberHot">{stats[key]}</div>
                    <button className="stat-btn" disabled={pool <= 0} onClick={() => adjustStat(key, 1)}>
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-2 font-mono text-[11px] tracking-[0.04em] text-smoke">dağıtılabilir puan: {pool}</div>
          </div>

          <div className="mb-[26px]">
            <label className="field-label mb-2.5">Sancak Rengi</label>
            <div className="flex gap-2.5">
              {SWATCHES.map((color) => (
                <div
                  key={color}
                  className={`swatch ${accent === color ? "selected" : ""}`}
                  style={{ background: color }}
                  onClick={() => setAccent(color)}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="min-h-[14px] font-mono text-[11px] text-[#e0725a]">{error}</div>
            <Button onClick={handleCreate}>Karakter Oluştur</Button>
          </div>
        </div>
      </Panel>
    </section>
  );
}
