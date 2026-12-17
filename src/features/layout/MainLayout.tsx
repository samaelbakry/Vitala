import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  type Variants,
} from "framer-motion";
import {
  LogOut,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Sun,
  X,
} from "lucide-react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { navigation } from "@/constants/sibebar";
import { Button } from "@/components/ui/button";
import { useAppDispatch, useAppSelector } from "../../app/store";
import Logo from "../../components/ui/Logo";
import { toggleSidebar, toggleTheme } from "../../components/ui/uiSlice";
import { supabase } from "../../lib/supabase";
import { clearAuth } from "../auth/authSlice";
import { clearActiveClinic } from "../clinic/clinicSlice";
import ClinicSwitcher from "../clinic/components/ClinicSwitcher";
import { useActiveClinic } from "../clinic/hooks/useActiveClinic";

const SPRING = {
  type: "spring",
  stiffness: 380,
  damping: 34,
  mass: 0.9,
} as const;

const labelVariants: Variants = {
  hidden: { opacity: 0, x: -8, width: 0 },
  visible: {
    opacity: 1,
    x: 0,
    width: "auto",
    transition: { duration: 0.22, delay: 0.08, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    x: -8,
    width: 0,
    transition: { duration: 0.12, ease: "easeIn" },
  },
};

const navListVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04, delayChildren: 0.08 } },
};

const navItemVariants: Variants = {
  hidden: { opacity: 0, x: -14 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.25, ease: "easeOut" },
  },
};

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined"
      ? window.matchMedia("(min-width: 768px)").matches
      : true,
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return isDesktop;
}

export default function MainLayout() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const isDesktop = useIsDesktop();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const user = useAppSelector((state) => state.auth.user);
  const sidebarOpen = useAppSelector((state) => state.ui.sidebarOpen);
  const theme = useAppSelector((state) => state.ui.theme);

  const { role } = useActiveClinic();

  const visibleNavigation = navigation.filter((item) => {
    if (!item.allowedRoles) return true;
    return role !== null && item.allowedRoles.includes(role);
  });

  const expanded = isDesktop ? sidebarOpen : true;
  const navOpen = isDesktop ? sidebarOpen : mobileMenuOpen;

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
    localStorage.setItem("vitala-theme", theme);
  }, [theme]);

  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;

      queryClient.clear();
      dispatch(clearAuth());
      dispatch(clearActiveClinic());

      toast.success("Signed out successfully");
      navigate("/login", { replace: true });
    } catch {
      toast.error("Unable to sign out");
    }
  };

  const displayName =
    user?.user_metadata?.full_name || user?.email?.split("@")[0] || "Account";

  return (
    <div className="relative flex min-h-screen overflow-clip bg-background text-foreground antialiased selection:bg-primary/20 selection:text-primary transition-colors duration-300">
      <div className="pointer-events-none fixed -left-32 -top-32 h-112 w-md rounded-full bg-sky-400/15 blur-3xl dark:bg-sky-500/15" />
      <div className="pointer-events-none fixed right-32 top-1/3 h-104 w-104 rounded-full bg-indigo-400/10 blur-3xl dark:bg-indigo-500/15" />
      <div className="pointer-events-none fixed -bottom-36 left-1/3 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl dark:bg-teal-500/10" />

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm md:hidden"
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={false}
        animate={{
          x: isDesktop ? 0 : mobileMenuOpen ? 0 : "-100%",
          width: isDesktop ? (sidebarOpen ? 256 : 80) : 288,
        }}
        transition={SPRING}
        className="fixed inset-y-0 left-0 z-50 flex shrink-0 flex-col overflow-hidden border-r border-white/60 bg-white/75 text-sidebar-foreground shadow-[0_20px_50px_rgba(15,23,42,0.08)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-neutral-950/70 dark:shadow-[0_20px_60px_rgba(0,0,0,0.45)] md:sticky md:top-0 md:z-30 md:h-screen md:shadow-none"
      >
        <div className="flex h-16 items-center justify-between border-b border-black/5 px-4 dark:border-white/10">
          <div className="relative flex h-full items-center overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={expanded ? "full" : "icon"}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.15 }}
              >
                <Logo light={theme === "dark"} iconOnly={!expanded} />
              </motion.div>
            </AnimatePresence>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
            className="h-8 w-8 rounded-full text-muted-foreground hover:bg-black/5 hover:text-foreground dark:hover:bg-white/10 md:hidden"
          >
            <X size={17} strokeWidth={1.8} />
          </Button>
        </div>

        <div className="border-b border-black/5 px-2 py-2.5 dark:border-white/10">
          <ClinicSwitcher sidebarOpen={expanded} />
        </div>

        <LayoutGroup id="sidebar-nav">
          <motion.nav
            key={navOpen ? "open" : "closed"}
            variants={navListVariants}
            initial={navOpen ? "hidden" : false}
            animate="visible"
            className="flex-1 space-y-1 overflow-y-auto overflow-x-hidden px-3 py-4"
          >
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.p
                  key="workspace-label"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="mb-2.5 overflow-hidden px-3 text-[11px] font-semibold tracking-tight text-muted-foreground/80"
                >
                  Workspace
                </motion.p>
              )}
            </AnimatePresence>

            {visibleNavigation.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div key={item.path} variants={navItemVariants}>
                  <NavLink
                    to={item.path}
                    end={item.path === "/dashboard"}
                    onClick={() => setMobileMenuOpen(false)}
                    title={!expanded ? item.label : undefined}
                    className={({ isActive }) =>
                      `group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium tracking-[-0.01em] transition-colors duration-200 ${
                        isActive
                          ? "text-foreground dark:text-white"
                          : "text-muted-foreground hover:bg-black/4 hover:text-foreground dark:hover:bg-white/6 dark:hover:text-white"
                      } ${!expanded ? "justify-center px-0" : ""}`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {isActive && (
                          <motion.span
                            layoutId="active-nav-pill"
                            transition={SPRING}
                            className="absolute inset-0 rounded-xl bg-white/90 shadow-[0_2px_10px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.8)] ring-1 ring-black/5 dark:bg-white/15 dark:shadow-[0_2px_12px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.12)] dark:ring-white/10"
                          />
                        )}

                        {isActive && (
                          <motion.span
                            layoutId="active-nav-indicator"
                            transition={SPRING}
                            className="absolute -left-3 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-primary dark:bg-sky-400"
                          />
                        )}

                        <motion.span
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.92 }}
                          transition={{
                            type: "spring",
                            stiffness: 500,
                            damping: 20,
                          }}
                          className="relative z-10 flex shrink-0"
                        >
                          <Icon
                            size={18}
                            strokeWidth={1.75}
                            className={`shrink-0 transition-colors duration-200 ${
                              isActive
                                ? "text-primary dark:text-sky-400"
                                : "text-muted-foreground group-hover:text-foreground dark:group-hover:text-white"
                            }`}
                          />
                        </motion.span>

                        <AnimatePresence initial={false}>
                          {expanded && (
                            <motion.span
                              key="label"
                              variants={labelVariants}
                              initial="hidden"
                              animate="visible"
                              exit="exit"
                              className="relative z-10 truncate whitespace-nowrap"
                            >
                              {item.label}
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </>
                    )}
                  </NavLink>
                </motion.div>
              );
            })}
          </motion.nav>
        </LayoutGroup>

        <motion.div
          key={navOpen ? "footer-open" : "footer-closed"}
          initial={navOpen ? { opacity: 0, x: -14 } : false}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.25,
            delay: 0.08 + visibleNavigation.length * 0.04,
          }}
          className="border-t border-black/5 p-3 dark:border-white/10"
        >
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleLogout}
            title={!expanded ? "Sign out" : undefined}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium tracking-[-0.01em] text-muted-foreground transition-colors duration-200 hover:bg-rose-500/10 hover:text-rose-600 dark:hover:bg-rose-500/15 dark:hover:text-rose-400 ${
              !expanded ? "justify-center px-0" : ""
            }`}
          >
            <LogOut size={18} strokeWidth={1.75} className="shrink-0" />
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.span
                  key="signout-label"
                  variants={labelVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="truncate whitespace-nowrap"
                >
                  Sign out
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </motion.div>
      </motion.aside>

      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-white/60 bg-white/70 px-4 shadow-[0_1px_12px_rgba(15,23,42,0.03)] backdrop-blur-2xl backdrop-saturate-150 transition-colors duration-300 dark:border-white/10 dark:bg-neutral-950/65 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="h-9 w-9 rounded-full border border-black/5 bg-white/60 text-foreground shadow-2xs backdrop-blur-md hover:bg-white/90 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 md:hidden"
            >
              <Menu size={18} strokeWidth={1.75} />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => dispatch(toggleSidebar())}
              aria-label="Toggle sidebar"
              className="hidden h-9 w-9 rounded-full border border-black/5 bg-white/60 text-muted-foreground shadow-2xs backdrop-blur-md transition-colors hover:bg-white/90 hover:text-foreground dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 dark:hover:text-white md:inline-flex"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={sidebarOpen ? "close" : "open"}
                  initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                  className="flex"
                >
                  {sidebarOpen ? (
                    <PanelLeftClose size={18} strokeWidth={1.7} />
                  ) : (
                    <PanelLeftOpen size={18} strokeWidth={1.7} />
                  )}
                </motion.span>
              </AnimatePresence>
            </Button>

            <div className="hidden h-4 w-px bg-black/10 dark:bg-white/15 sm:block" />

            <span className="hidden text-[12px] font-medium tracking-[-0.01em] text-muted-foreground sm:inline-block">
              Healthcare Management
            </span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => dispatch(toggleTheme())}
              aria-label={
                theme === "light"
                  ? "Switch to dark mode"
                  : "Switch to light mode"
              }
              title={theme === "light" ? "Dark mode" : "Light mode"}
              className="h-9 w-9 rounded-full border border-black/5 bg-white/70 text-foreground shadow-[0_2px_8px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl transition-colors duration-200 hover:bg-white dark:border-white/10 dark:bg-white/10 dark:text-amber-300 dark:shadow-[0_2px_10px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.12)] dark:hover:bg-white/15"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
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
                </motion.span>
              </AnimatePresence>
            </Button>

            {user && (
              <div className="hidden items-center gap-2.5 rounded-full border border-black/5 bg-white/70 py-1 pl-1.5 pr-3.5 shadow-[0_2px_8px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl dark:border-white/10 dark:bg-white/10 dark:shadow-[0_2px_10px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.1)] sm:flex">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold text-primary dark:bg-sky-400/20 dark:text-sky-300">
                  {displayName.charAt(0).toUpperCase()}
                </div>
                <span className="max-w-44 truncate text-[12.5px] font-medium tracking-[-0.01em] text-foreground/90 dark:text-white/90">
                  {displayName}
                </span>
              </div>
            )}
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1600px] flex-1 p-4 sm:p-6 lg:p-8">
          <div className="min-h-full rounded-3xl border border-white/60 bg-white/60 p-4 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-xl backdrop-saturate-150 transition-colors duration-300 dark:border-white/10 dark:bg-neutral-900/55 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)] sm:p-6 lg:p-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
