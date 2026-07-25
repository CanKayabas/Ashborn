export interface GameClass {
  id: string;
  name: string;
  tag: string;
  color: string;
  desc: string;
}

export const CLASSES: GameClass[] = [
  {
    id: "ashhunter",
    name: "Kül Avcısı",
    tag: "menzilli / hayatta kalma",
    color: "#e8542a",
    desc: "Uzaktan vurur, tuzak kurar. Yalnız avlanır, asla iz bırakmaz.",
  },
  {
    id: "shadowblade",
    name: "Gölge Bıçağı",
    tag: "yakın dövüş / hız",
    color: "#7a5ce0",
    desc: "Karanlıkta hareket eder. İkinci vuruşa fırsat vermez.",
  },
  {
    id: "flameshaman",
    name: "Alev Şamanı",
    tag: "büyü / destek",
    color: "#ffb347",
    desc: "Külü ateşe, ateşi güce çevirir. Müttefiklerini alevle korur.",
  },
  {
    id: "ironwarden",
    name: "Demir Nöbetçi",
    tag: "tank / savunma",
    color: "#8d8272",
    desc: "Ön safta durur. Yıkılmadan önce bin kez sınanmalı.",
  },
];

export const SWATCHES = ["#e8542a", "#ffb347", "#7a5ce0", "#8fbf7a", "#e0725a", "#9db4c0"];
