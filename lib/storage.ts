import type { Character } from "./store";

/**
 * GEÇİCİ MOCK KATMANI
 * ---------------------------------------------------------------------
 * Bu dosya, gerçek bir sunucu/veritabanı gelene kadar hesap ve karakter
 * verisini tarayıcının localStorage'ında tutar. Çok oyunculu senkronizasyon,
 * güvenli kimlik doğrulama (şifre hash'leme, oturum token'ları vb.) ve
 * kalıcı sunucu tarafı veri için ileride bir backend bölümü (API route'lar
 * veya ayrı bir servis + veritabanı) ekleyeceğiz. O zaman bu dosyanın
 * içi bir fetch() katmanıyla değiştirilecek, dışa açtığı fonksiyon
 * imzaları aynı kalabilir.
 */

interface Account {
  passHash: string;
  createdAt: number;
}

const ACCOUNT_PREFIX = "ashborn:account:";
const CHARACTER_PREFIX = "ashborn:character:";

function isBrowser() {
  return typeof window !== "undefined";
}

// Gerçek kriptografi değildir — sadece düz metin şifreyi localStorage'da
// çıplak tutmamak için basit bir karıştırma. Backend geldiğinde kaldırılacak.
export function scramble(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (Math.imul(31, hash) + str.charCodeAt(i)) | 0;
  }
  return (hash >>> 0).toString(16);
}

export function getAccount(username: string): Account | null {
  if (!isBrowser()) return null;
  const raw = window.localStorage.getItem(ACCOUNT_PREFIX + username);
  return raw ? (JSON.parse(raw) as Account) : null;
}

export function setAccount(username: string, account: Account): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(ACCOUNT_PREFIX + username, JSON.stringify(account));
}

export function getCharacter(username: string): Character | null {
  if (!isBrowser()) return null;
  const raw = window.localStorage.getItem(CHARACTER_PREFIX + username);
  return raw ? (JSON.parse(raw) as Character) : null;
}

export function setCharacter(username: string, character: Character): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(CHARACTER_PREFIX + username, JSON.stringify(character));
}
