export const TILE_W = 64;
export const TILE_H = 32;
export const WORLD_SIZE = 48;

export function cartToIso(x: number, y: number) {
  return {
    ix: (x - y) * (TILE_W / 2),
    iy: (x + y) * (TILE_H / 2),
  };
}

// Deterministik sözde-rastgele değer üretir (tohum = tile koordinatı).
// Böylece dünya her karede yeniden hesaplansa da aynı görünümü korur.
export function hashTile(x: number, y: number): number {
  let h = (x * 374761393 + y * 668265263) ^ (x * 69069 + y);
  h = (h ^ (h >> 13)) * 1274126177;
  return ((h ^ (h >> 16)) >>> 0) / 4294967295;
}

export type TileType = "grass" | "path" | "stone";

export function tileType(x: number, y: number): TileType {
  const n = hashTile(x, y);
  if (n < 0.06) return "stone";
  if (n < 0.14) return "path";
  return "grass";
}

export const TILE_COLORS: Record<TileType, [string, string]> = {
  grass: ["#2c3320", "#374026"],
  path: ["#4a3a26", "#57452e"],
  stone: ["#3a3630", "#454039"],
};
