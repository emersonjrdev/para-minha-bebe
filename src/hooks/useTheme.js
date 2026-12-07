import { useEffect, useState } from "react";

const KEY = "bebe:visual";

export default function useTheme() {
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem(KEY) !== "claro"; // noturno por padrão
    } catch {
      return true;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem(KEY, dark ? "escuro" : "claro");
    } catch {
      /* navegação privada: tudo bem não salvar */
    }
  }, [dark]);

  return [dark, setDark];
}
