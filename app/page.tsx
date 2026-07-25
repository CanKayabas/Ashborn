"use client";

import { useAshbornStore } from "@/lib/store";
import EmberParticles from "@/components/EmberParticles";
import LoadingScreen from "@/components/screens/LoadingScreen";
import AuthScreen from "@/components/screens/AuthScreen";
import CharacterCreateScreen from "@/components/screens/CharacterCreateScreen";
import GameScreen from "@/components/screens/GameScreen";

export default function Home() {
  const screen = useAshbornStore((s) => s.screen);

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-void">
      <EmberParticles />
      <div className="relative z-[2] h-full w-full">
        {screen === "loading" && <LoadingScreen />}
        {screen === "auth" && <AuthScreen />}
        {screen === "charcreate" && <CharacterCreateScreen />}
        {screen === "game" && <GameScreen />}
      </div>
    </main>
  );
}
