"use client";

import React, { useState } from "react";
import HomeScreen from "./HomeScreen";
import MainHeadCalculator from "./MainHeadCalculator";
import BranchCalculator from "./BranchCalculator";

type Screen = "home" | "main" | "branch";

export default function Calculator() {
  const [screen, setScreen] = useState<Screen>("home");

  return (
    <>
      {screen === "home"   && <HomeScreen onSelect={(s) => setScreen(s)} />}
      {screen === "main"   && <MainHeadCalculator onBack={() => setScreen("home")} />}
      {screen === "branch" && <BranchCalculator onBack={() => setScreen("home")} />}
    </>
  );
}
