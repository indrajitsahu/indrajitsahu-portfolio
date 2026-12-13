"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const PreloaderContext = createContext(true);

/** False while the intro curtain still covers the page. Entrance animations wait for it. */
export const usePreloaderDone = () => useContext(PreloaderContext);

export function PreloaderProvider({ children }: { children: ReactNode }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    // The curtain is a CSS animation that may already be over by now. It is absent on admin
    // pages and with reduced motion, which resolves at once.
    const curtain = document.querySelector(".preloader");
    const finish = () => setDone(true);
    Promise.all((curtain?.getAnimations() ?? []).map((a) => a.finished)).then(finish, finish);
  }, []);

  return <PreloaderContext value={done}>{children}</PreloaderContext>;
}
