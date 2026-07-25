"use client";

import { useState } from "react";
import { useAshbornStore } from "@/lib/store";
import { getAccount, setAccount, getCharacter, scramble } from "@/lib/storage";
import Panel from "@/components/ui/Panel";
import Button from "@/components/ui/Button";

export default function AuthScreen() {
  const setScreen = useAshbornStore((s) => s.setScreen);
  const setCurrentUser = useAshbornStore((s) => s.setCurrentUser);
  const setCharacter = useAshbornStore((s) => s.setCharacter);

  const [tab, setTab] = useState<"login" | "register">("login");

  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginMsg, setLoginMsg] = useState<{ text: string; type: "error" | "ok" } | null>(null);

  const [regUser, setRegUser] = useState("");
  const [regPass, setRegPass] = useState("");
  const [regPass2, setRegPass2] = useState("");
  const [regMsg, setRegMsg] = useState<{ text: string; type: "error" | "ok" } | null>(null);

  function handleRegister() {
    const user = regUser.trim();
    if (user.length < 3) return setRegMsg({ text: "Kullanıcı adı en az 3 karakter olmalı.", type: "error" });
    if (regPass.length < 4) return setRegMsg({ text: "Şifre en az 4 karakter olmalı.", type: "error" });
    if (regPass !== regPass2) return setRegMsg({ text: "Şifreler eşleşmiyor.", type: "error" });

    if (getAccount(user)) return setRegMsg({ text: "Bu kullanıcı adı zaten alınmış.", type: "error" });

    setAccount(user, { passHash: scramble(regPass), createdAt: Date.now() });
    setRegMsg({ text: "Hesap oluşturuldu. Karakterine can veriyoruz...", type: "ok" });
    setCurrentUser(user);
    setTimeout(() => setScreen("charcreate"), 700);
  }

  function handleLogin() {
    const user = loginUser.trim();
    if (!user || !loginPass) return setLoginMsg({ text: "Kullanıcı adı ve şifre gerekli.", type: "error" });

    const account = getAccount(user);
    if (!account || account.passHash !== scramble(loginPass)) {
      return setLoginMsg({ text: "Kullanıcı adı ya da şifre hatalı.", type: "error" });
    }

    setCurrentUser(user);
    setLoginMsg({ text: "Giriş başarılı.", type: "ok" });

    const char = getCharacter(user);
    setTimeout(() => {
      if (char) {
        setCharacter(char);
        setScreen("game");
      } else {
        setScreen("charcreate");
      }
    }, 500);
  }

  return (
    <section className="flex h-full w-full items-center justify-center">
      <Panel className="w-[min(400px,90vw)] px-9 pb-8 pt-9">
        <div className="eyebrow text-center">ashborn&apos;a hoş geldin</div>
        <h2 className="mb-1 mt-2.5 text-center font-display text-[26px] tracking-[0.08em]">Küle Dönüş</h2>

        <div className="mb-6 flex gap-0.5">
          <div
            onClick={() => setTab("login")}
            className={`flex-1 cursor-pointer border-b-2 py-2.5 text-center font-mono text-[11px] uppercase tracking-[0.2em] transition-colors ${
              tab === "login" ? "border-ember text-emberHot" : "border-ashBorder text-smoke"
            }`}
          >
            Giriş Yap
          </div>
          <div
            onClick={() => setTab("register")}
            className={`flex-1 cursor-pointer border-b-2 py-2.5 text-center font-mono text-[11px] uppercase tracking-[0.2em] transition-colors ${
              tab === "register" ? "border-ember text-emberHot" : "border-ashBorder text-smoke"
            }`}
          >
            Kayıt Ol
          </div>
        </div>

        {tab === "login" ? (
          <div>
            <div className="mb-4">
              <label className="field-label">Kullanıcı Adı</label>
              <input
                className="field-input"
                type="text"
                autoComplete="username"
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
              />
            </div>
            <div className="mb-4">
              <label className="field-label">Şifre</label>
              <input
                className="field-input"
                type="password"
                autoComplete="current-password"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              />
            </div>
            <div
              className={`min-h-[16px] my-1.5 mb-[18px] text-center font-mono text-[11.5px] ${
                loginMsg?.type === "error" ? "text-[#e0725a]" : loginMsg?.type === "ok" ? "text-[#8fbf7a]" : ""
              }`}
            >
              {loginMsg?.text}
            </div>
            <Button className="w-full text-center" onClick={handleLogin}>
              Giriş Yap
            </Button>
          </div>
        ) : (
          <div>
            <div className="mb-4">
              <label className="field-label">Kullanıcı Adı</label>
              <input
                className="field-input"
                type="text"
                autoComplete="username"
                value={regUser}
                onChange={(e) => setRegUser(e.target.value)}
              />
            </div>
            <div className="mb-4">
              <label className="field-label">Şifre</label>
              <input
                className="field-input"
                type="password"
                autoComplete="new-password"
                value={regPass}
                onChange={(e) => setRegPass(e.target.value)}
              />
            </div>
            <div className="mb-4">
              <label className="field-label">Şifre (Tekrar)</label>
              <input
                className="field-input"
                type="password"
                autoComplete="new-password"
                value={regPass2}
                onChange={(e) => setRegPass2(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleRegister()}
              />
            </div>
            <div
              className={`min-h-[16px] my-1.5 mb-[18px] text-center font-mono text-[11.5px] ${
                regMsg?.type === "error" ? "text-[#e0725a]" : regMsg?.type === "ok" ? "text-[#8fbf7a]" : ""
              }`}
            >
              {regMsg?.text}
            </div>
            <Button className="w-full text-center" onClick={handleRegister}>
              Hesap Oluştur
            </Button>
          </div>
        )}

        <div className="mt-[18px] text-center font-mono text-[10px] leading-relaxed text-smoke opacity-60">
          bu bölümde hesaplar bu tarayıcıda saklanır ·<br />
          gerçek sunucu altyapısı sonraki bölümlerde eklenecek
        </div>
      </Panel>
    </section>
  );
}
