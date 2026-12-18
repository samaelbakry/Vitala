import { ShieldAlert, LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";

export default function AccessSuspendedPage() {
  async function handleLogout() {
    await supabase.auth.signOut();
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-10 text-foreground antialiased selection:bg-primary/20 selection:text-primary transition-colors duration-300 sm:px-6">
      <div className="pointer-events-none fixed -left-32 -top-32 h-112 w-md rounded-full bg-amber-400/15 blur-3xl dark:bg-amber-500/15" />
      <div className="pointer-events-none fixed -bottom-32 -right-32 h-112 w-md rounded-full bg-sky-400/15 blur-3xl dark:bg-sky-500/15" />
      <div className="pointer-events-none fixed left-1/2 top-1/2 h-88 w-88 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-400/10 blur-3xl dark:bg-rose-500/10" />

      <section className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-white/75 bg-white/80 p-6 text-center shadow-[0_24px_60px_rgba(15,23,42,0.09),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 dark:border-white/15 dark:bg-neutral-950/75 dark:shadow-[0_28px_72px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.1)] sm:rounded-[32px] sm:p-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-14 left-1/2 h-36 w-36 -translate-x-1/2 rounded-full bg-amber-400/15 blur-2xl dark:bg-amber-400/10"
        />

        <div className="relative mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-500/20 bg-amber-500/10 text-amber-600 shadow-[0_8px_24px_rgba(245,158,11,0.14),inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-md dark:border-amber-400/20 dark:bg-amber-400/15 dark:text-amber-300 dark:shadow-none">
          <ShieldAlert className="h-7 w-7" strokeWidth={1.8} />
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-[11px] font-medium tracking-tight text-amber-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] backdrop-blur-md dark:border-amber-400/20 dark:bg-amber-400/15 dark:text-amber-300 dark:shadow-none">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500 dark:bg-amber-400" />
          Account Restricted
        </span>

        <h1 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-foreground dark:text-white sm:text-[28px]">
          Clinic Access Suspended
        </h1>

        <p className="mt-2.5 text-[13.5px] leading-relaxed tracking-[-0.01em] text-muted-foreground sm:text-sm">
          Your access to this clinic has been temporarily suspended. You can no
          longer access its dashboard, appointments, or patient records.
        </p>

        <div className="mt-6 rounded-2xl border border-black/5 bg-white/60 p-4 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/4 dark:shadow-none">
          <p className="text-[13px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
            What should you do?
          </p>

          <p className="mt-1 text-[13px] leading-relaxed tracking-[-0.01em] text-muted-foreground">
            Please contact your clinic administrator if you believe this is a
            mistake.
          </p>
        </div>

        <div className="mt-7">
          <Button
            type="button"
            onClick={handleLogout}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary/90 px-5 text-[13.5px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_10px_24px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:scale-[1.01] hover:bg-primary active:scale-[0.99] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20 dark:shadow-[0_10px_28px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.2)]"
          >
            <LogOut className="h-4 w-4" strokeWidth={1.85} />
            <span>Sign out</span>
          </Button>
        </div>
      </section>
    </main>
  );
}