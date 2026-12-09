"use client";

import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

export default function ThemeToggle() {
  const { setTheme, theme, resolvedTheme } = useTheme();
  const currentTheme = theme === "system" ? resolvedTheme : theme;

  return (
    <Button
      className="relative h-7 w-7 cursor-pointer p-1"
      size="sm"
      variant="ghost"
      onClick={() => {
        setTheme(currentTheme === "light" ? "dark" : "light");
      }}
    >
      {/* Modo claro: se muestra la imagen negro.png */}
      <img
        alt="Cambiar a modo oscuro"
        className="h-5 w-5 scale-100 rotate-0 object-contain transition-all dark:scale-0 dark:-rotate-90"
        height={20}
        src="/negro.png"
        width={20}
      />

      {/* Modo oscuro: se muestra la imagen blanco.png */}
      <img
        alt="Cambiar a modo claro"
        className="absolute h-5 w-5 scale-0 rotate-90 object-contain transition-all dark:scale-100 dark:rotate-0"
        height={20}
        src="/blanco.png"
        width={20}
      />

      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}