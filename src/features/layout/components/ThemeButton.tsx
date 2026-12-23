import { useAppDispatch, useAppSelector } from "@/app/store";
import { Button } from "@/components/ui/button";
import { toggleTheme } from "@/components/ui/uiSlice";
import { AnimatePresence, m } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useEffect } from "react";

export default function ThemeButton() {
  const dispatch = useAppDispatch();

  const theme = useAppSelector((state) => state.ui.theme);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
    localStorage.setItem("vitala-theme", theme);
  }, [theme]);

  const handleChangeTheme = () => {
    if (!document.startViewTransition) {
      dispatch(toggleTheme());
      return;
    }

    document.startViewTransition(() => {
      dispatch(toggleTheme());
    });
  };

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        onClick={handleChangeTheme}
        aria-label={
          theme === "light" ? "Switch to dark mode" : "Switch to light mode"
        }
        title={theme === "light" ? "Dark mode" : "Light mode"}
        className="h-9 w-9 rounded-full border border-black/5 bg-white/70 text-foreground shadow-[0_2px_8px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl transition-colors duration-200 hover:bg-white dark:border-white/10 dark:bg-white/10 dark:text-amber-300 dark:shadow-[0_2px_10px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.12)] dark:hover:bg-white/15"
      >
        <AnimatePresence mode="wait" initial={false}>
          <m.span
            key={theme}
            initial={{ opacity: 0, rotate: -60, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 60, scale: 0.6 }}
            transition={{ duration: 0.18 }}
            className="flex"
          >
            {theme === "light" ? (
              <Moon size={16} strokeWidth={1.8} />
            ) : (
              <Sun size={16} strokeWidth={1.8} />
            )}
          </m.span>
        </AnimatePresence>
      </Button>
    </>
  );
}
