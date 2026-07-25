import type { Character } from "@/lib/store";
import { TILE_W, TILE_H, WORLD_SIZE, cartToIso, hashTile, tileType, TILE_COLORS } from "@/lib/isometric";

interface PlayerState {
  x: number;
  y: number;
  speed: number;
}

export interface GameEngineHandle {
  stop: () => void;
}

/**
 * Canvas üzerinde izometrik dünyayı, oyuncuyu ve kamerayı yöneten
 * bağımsız motor. React yaşam döngüsünden ayrı tutulur ki oyun mantığı
 * ileride (envanter, savaş, ağ senkronizasyonu) React'ten bağımsız
 * büyüyebilsin.
 */
export function createGameEngine(canvas: HTMLCanvasElement, character: Character): GameEngineHandle {
  const ctx = canvas.getContext("2d")!;
  const keys: Record<string, boolean> = {};
  const player: PlayerState = { x: WORLD_SIZE / 2, y: WORLD_SIZE / 2, speed: 4.2 };

  let running = true;
  let lastTime = 0;
  let rafId = 0;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  function onKeyDown(e: KeyboardEvent) {
    keys[e.key.toLowerCase()] = true;
  }
  function onKeyUp(e: KeyboardEvent) {
    keys[e.key.toLowerCase()] = false;
  }
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);

  function updatePlayer(dt: number) {
    let dx = 0;
    let dy = 0;
    if (keys["w"] || keys["arrowup"]) {
      dx -= 1;
      dy -= 1;
    }
    if (keys["s"] || keys["arrowdown"]) {
      dx += 1;
      dy += 1;
    }
    if (keys["a"] || keys["arrowleft"]) {
      dx -= 1;
      dy += 1;
    }
    if (keys["d"] || keys["arrowright"]) {
      dx += 1;
      dy -= 1;
    }

    if (dx !== 0 || dy !== 0) {
      const len = Math.hypot(dx, dy);
      dx /= len;
      dy /= len;
      player.x += dx * player.speed * dt;
      player.y += dy * player.speed * dt;
      player.x = Math.max(1, Math.min(WORLD_SIZE - 2, player.x));
      player.y = Math.max(1, Math.min(WORLD_SIZE - 2, player.y));
    }
  }

  function drawWorld() {
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0a0908";
    ctx.fillRect(0, 0, W, H);

    const camIso = cartToIso(player.x, player.y);
    const originX = W / 2 - camIso.ix;
    const originY = H / 2 - camIso.iy;

    const px = Math.floor(player.x);
    const py = Math.floor(player.y);
    const RANGE = 18;

    const tiles: { x: number; y: number; depth: number }[] = [];
    for (let x = px - RANGE; x <= px + RANGE; x++) {
      for (let y = py - RANGE; y <= py + RANGE; y++) {
        if (x < 0 || y < 0 || x >= WORLD_SIZE || y >= WORLD_SIZE) continue;
        if (Math.abs(x - px) + Math.abs(y - py) > RANGE) continue;
        tiles.push({ x, y, depth: x + y });
      }
    }
    tiles.sort((a, b) => a.depth - b.depth);

    for (const t of tiles) {
      const iso = cartToIso(t.x, t.y);
      const sx = originX + iso.ix;
      const sy = originY + iso.iy;
      if (sx < -TILE_W || sx > W + TILE_W || sy < -TILE_H * 2 || sy > H + TILE_H * 2) continue;

      const type = tileType(t.x, t.y);
      const shade = hashTile(t.x + 91, t.y + 7) > 0.5 ? 0 : 1;
      ctx.fillStyle = TILE_COLORS[type][shade];
      ctx.beginPath();
      ctx.moveTo(sx, sy - TILE_H / 2);
      ctx.lineTo(sx + TILE_W / 2, sy);
      ctx.lineTo(sx, sy + TILE_H / 2);
      ctx.lineTo(sx - TILE_W / 2, sy);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,.25)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // oyuncu
    const pIso = cartToIso(player.x, player.y);
    const psx = originX + pIso.ix;
    const psy = originY + pIso.iy;
    const accent = character.accent;
    const bodyColor = character.color;

    ctx.fillStyle = "rgba(0,0,0,.45)";
    ctx.beginPath();
    ctx.ellipse(psx, psy + 6, 14, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.ellipse(psx, psy - 16, 10, 18, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(psx - 9, psy - 16);
    ctx.lineTo(psx + 9, psy - 8);
    ctx.stroke();

    ctx.fillStyle = "#c9a988";
    ctx.beginPath();
    ctx.arc(psx, psy - 32, 7, 0, Math.PI * 2);
    ctx.fill();

    // vinyet
    const vgrad = ctx.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, H * 0.75);
    vgrad.addColorStop(0, "rgba(0,0,0,0)");
    vgrad.addColorStop(1, "rgba(0,0,0,.55)");
    ctx.fillStyle = vgrad;
    ctx.fillRect(0, 0, W, H);
  }

  function loop(ts: number) {
    if (!running) return;
    const dt = Math.min((ts - (lastTime || ts)) / 1000, 0.05);
    lastTime = ts;
    updatePlayer(dt);
    drawWorld();
    rafId = requestAnimationFrame(loop);
  }
  rafId = requestAnimationFrame(loop);

  return {
    stop() {
      running = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    },
  };
}
