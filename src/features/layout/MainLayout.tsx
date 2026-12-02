import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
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

export default function MainLayout() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const user = useAppSelector((state) => state.auth.user);
  const sidebarOpen = useAppSelector((state) => state.ui.sidebarOpen);
  const theme = useAppSelector((state) => state.ui.theme);

  const { role } = useActiveClinic();

  const visibleNavigation = navigation.filter((item) => {
    if (!item.allowedRoles) return true;

    return role !== null && item.allowedRoles.includes(role);
  });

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
      <div className="pointer-events-none fixed -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-sky-400/15 blur-3xl dark:bg-sky-500/15" />
      <div className="pointer-events-none fixed right-[-8rem] top-1/3 h-[26rem] w-[26rem] rounded-full bg-indigo-400/10 blur-3xl dark:bg-indigo-500/15" />
      <div className="pointer-events-none fixed -bottom-36 left-1/3 h-[24rem] w-[24rem] rounded-full bg-teal-400/10 blur-3xl dark:bg-teal-500/10" />

      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm transition-opacity duration-200 md:hidden"
        />
      )}

      <aside
        className={`${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        } ${
          sidebarOpen ? "md:w-64" : "md:w-20"
        } fixed inset-y-0 left-0 z-50 flex w-72 shrink-0 flex-col border-r border-white/60 bg-white/75 text-sidebar-foreground shadow-[0_20px_50px_rgba(15,23,42,0.08)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 ease-out dark:border-white/10 dark:bg-neutral-950/70 dark:shadow-[0_20px_60px_rgba(0,0,0,0.45)] md:sticky md:top-0 md:z-30 md:h-screen md:shadow-none`}
      >
        <div className="flex h-16 items-center justify-between border-b border-black/5 px-4 dark:border-white/10">
          <div className="flex items-center overflow-hidden">
            {sidebarOpen ? (
              <Logo light={theme === "dark"} />
            ) : (
              <Logo light={theme === "dark"} iconOnly />
            )}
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
          <ClinicSwitcher sidebarOpen={sidebarOpen} />
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {sidebarOpen && (
            <p className="mb-2.5 px-3 text-[11px] font-semibold tracking-tight text-muted-foreground/80">
              Workspace
            </p>
          )}

          {visibleNavigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/dashboard"}
                onClick={() => setMobileMenuOpen(false)}
                title={!sidebarOpen ? item.label : undefined}
                className={({ isActive }) =>
                  `group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium tracking-[-0.01em] transition-all duration-200 ${
                    isActive
                      ? "bg-white/90 text-foreground shadow-[0_2px_10px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.8)] ring-1 ring-black/5 dark:bg-white/15 dark:text-white dark:shadow-[0_2px_12px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.12)] dark:ring-white/10"
                      : "text-muted-foreground hover:bg-black/[0.04] hover:text-foreground dark:hover:bg-white/[0.06] dark:hover:text-white"
                  } ${!sidebarOpen ? "md:justify-center md:px-0" : ""}`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      size={18}
                      strokeWidth={1.75}
                      className={`shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                        isActive
                          ? "text-primary dark:text-sky-400"
                          : "text-muted-foreground group-hover:text-foreground dark:group-hover:text-white"
                      }`}
                    />

                    <span
                      className={`truncate ${
                        !sidebarOpen ? "md:hidden" : "block"
                      }`}
                    >
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-black/5 p-3 dark:border-white/10">
          <button
            onClick={handleLogout}
            title={!sidebarOpen ? "Sign out" : undefined}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium tracking-[-0.01em] text-muted-foreground transition-all duration-200 hover:bg-rose-500/10 hover:text-rose-600 dark:hover:bg-rose-500/15 dark:hover:text-rose-400 ${
              !sidebarOpen ? "md:justify-center md:px-0" : ""
            }`}
          >
            <LogOut size={18} strokeWidth={1.75} className="shrink-0" />
            <span className={`truncate ${!sidebarOpen ? "md:hidden" : "block"}`}>
              Sign out
            </span>
          </button>
        </div>
      </aside>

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
              className="hidden h-9 w-9 rounded-full border border-black/5 bg-white/60 text-muted-foreground shadow-2xs backdrop-blur-md transition-all hover:bg-white/90 hover:text-foreground dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 dark:hover:text-white md:inline-flex"
            >
              {sidebarOpen ? (
                <PanelLeftClose size={18} strokeWidth={1.7} />
              ) : (
                <PanelLeftOpen size={18} strokeWidth={1.7} />
              )}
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
              className="h-9 w-9 rounded-full border border-black/5 bg-white/70 text-foreground shadow-[0_2px_8px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl transition-all duration-200 hover:scale-105 hover:bg-white dark:border-white/10 dark:bg-white/10 dark:text-amber-300 dark:shadow-[0_2px_10px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.12)] dark:hover:bg-white/15"
            >
              {theme === "light" ? (
                <Moon size={16} strokeWidth={1.8} />
              ) : (
                <Sun size={16} strokeWidth={1.8} />
              )}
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