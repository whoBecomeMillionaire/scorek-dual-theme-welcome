import { useCallback, useEffect, useState } from "react";

export type ThemeChoice = "light" | "dark" | "system";
const KEY = "scorek-theme";

function apply(choice: ThemeChoice) {
  const dark = choice === "dark" || (choice === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
  return dark;
}

/** Light / dark / system theme, saved in localStorage "scorek-theme". */
export function useTheme() {
  const [choice, setChoice] = useState<ThemeChoice>("light");
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem(KEY) as ThemeChoice | null;
    const c = saved === "dark" || saved === "system" ? saved : "light";
    setChoice(c);
    setDark(apply(c));
  }, []);
  useEffect(() => {
    if (choice !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const on = () => setDark(apply("system"));
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [choice]);
  const setTheme = useCallback((c: ThemeChoice) => {
    localStorage.setItem(KEY, c);
    setChoice(c);
    setDark(apply(c));
  }, []);
  return { choice, dark, setTheme };
}
