import { Outlet } from "react-router-dom";
import {
  ArrowUpRight,
  Check,
  Clock3,
  HeartPulse,
  UsersRound,
} from "lucide-react";
import Logo from "../../components/ui/Logo";

function AppointmentCard({
  time,
  name,
  detail,
  tone,
  status,
}: {
  time: string;
  name: string;
  detail: string;
  tone: "blue" | "peach" | "slate";
  status?: string;
}) {
  const tones = {
    blue: "border-sky-500/20 bg-sky-500/10 text-sky-700 dark:border-sky-400/20 dark:bg-sky-400/15 dark:text-sky-300",
    peach:
      "border-amber-500/20 bg-amber-500/10 text-amber-700 dark:border-amber-400/20 dark:bg-amber-400/15 dark:text-amber-300",
    slate:
      "border-indigo-500/20 bg-indigo-500/10 text-indigo-700 dark:border-indigo-400/20 dark:bg-indigo-400/15 dark:text-indigo-300",
  };

  return (
    <div className="relative z-10 rounded-2xl border border-white/80 bg-white/80 p-3.5 shadow-[0_8px_24px_rgba(15,23,42,0.05),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/95 dark:border-white/10 dark:bg-white/6 dark:shadow-[0_10px_28px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/10 sm:p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-[11px] font-medium tabular-nums text-muted-foreground">
          <Clock3 className="size-3.5" strokeWidth={1.8} />
          {time}
        </span>

        {status && (
          <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium tracking-tight text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/15 dark:text-emerald-300">
            {status}
          </span>
        )}
      </div>

      <div className="mt-3 flex items-center gap-2.5">
        <div
          className={`flex size-9 shrink-0 items-center justify-center rounded-xl border shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:shadow-none ${tones[tone]}`}
        >
          <UsersRound className="size-4" strokeWidth={1.8} />
        </div>

        <div className="min-w-0">
          <p className="truncate text-[13px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
            {name}
          </p>
          <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
            {detail}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function AuthLayout() {
  return (
    <main className="relative flex min-h-dvh flex-col justify-between overflow-x-clip bg-background px-4 py-4 text-foreground antialiased selection:bg-primary/20 selection:text-primary transition-colors duration-300 sm:px-8 sm:py-5">
      {" "}
      <div className="pointer-events-none fixed -left-32 -top-32 h-120 w-120 rounded-full bg-sky-400/15 blur-3xl dark:bg-sky-500/15" />
      <div className="pointer-events-none fixed -bottom-32 -right-32 h-120 w-120 rounded-full bg-indigo-400/15 blur-3xl dark:bg-indigo-500/15" />
      <div className="pointer-events-none fixed left-1/2 top-1/3 h-96 w-[24rem] -translate-x-1/2 rounded-full bg-teal-400/10 blur-3xl dark:bg-teal-500/10" />
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between">
        <Logo />

        <div className="inline-flex items-center gap-2 rounded-full border border-white/75 bg-white/70 px-3.5 py-1.5 text-[11.5px] font-medium tracking-[-0.01em] text-muted-foreground shadow-[0_4px_14px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl dark:border-white/10 dark:bg-white/6 dark:shadow-[0_4px_16px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.08)] sm:text-xs">
          <span className="size-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
          <span>Secure clinic workspace</span>
        </div>
      </header>
      <section className="relative z-10 mx-auto grid w-full max-w-xl grid-cols-1 items-stretch gap-5 py-5 lg:my-auto lg:max-w-6xl lg:grid-cols-[1.12fr_0.88fr] lg:gap-8 lg:py-5">
        {" "}
        <div className="relative z-10 flex h-full flex-col">
          <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/75 bg-linear-to-br from-white/80 via-white/70 to-sky-50/60 px-5 pb-6 pt-7 shadow-[0_20px_50px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:from-neutral-900/75 dark:via-neutral-950/70 dark:to-sky-950/40 dark:shadow-[0_24px_64px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)] sm:rounded-[32px] sm:px-9 sm:pb-8 sm:pt-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-28 size-95 rounded-full border border-sky-400/20 bg-sky-400/10 blur-2xl dark:border-sky-400/10 dark:bg-sky-400/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-16 size-65 rounded-full bg-indigo-400/10 blur-3xl dark:bg-indigo-400/10"
            />

            <div className="relative z-10">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/75 px-3 py-1 text-[11px] font-semibold tracking-tight text-primary shadow-[0_2px_8px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.07] dark:text-sky-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                <HeartPulse className="size-3.5" strokeWidth={1.9} />
                Care, connected
              </div>

              <h1 className="max-w-lg text-3xl font-semibold leading-[1.08] tracking-[-0.04em] text-foreground dark:text-white sm:text-5xl">
                A calmer day
                <br />
                starts here
                <span className="text-primary dark:text-sky-400">.</span>
              </h1>

              <p className="mt-4 max-w-md text-[14px] leading-6 tracking-[-0.01em] text-muted-foreground sm:text-[15px]">
                Your patients, appointments, and team—thoughtfully brought
                together in one place.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium tracking-[-0.01em] text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <span className="flex size-4 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-300">
                    <Check className="size-2.5" strokeWidth={2.5} />
                  </span>
                  Less admin, more care
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="flex size-4 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-300">
                    <Check className="size-2.5" strokeWidth={2.5} />
                  </span>
                  Your clinic in sync
                </span>
              </div>
            </div>

            <div className="relative z-10 mt-7 sm:mt-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-5 right-5 top-5 hidden h-px bg-linear-to-r from-sky-400/40 via-indigo-400/30 to-amber-400/40 sm:block"
              />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-3.5">
                <AppointmentCard
                  time="09:00 AM"
                  name="Patient check-in"
                  detail="A smooth start"
                  tone="blue"
                  status="Confirmed"
                />
                <AppointmentCard
                  time="10:30 AM"
                  name="Consultation"
                  detail="Care in focus"
                  tone="peach"
                />
                <AppointmentCard
                  time="12:00 PM"
                  name="Team follow-up"
                  detail="Everyone in sync"
                  tone="slate"
                />
              </div>
            </div>

            <div className="relative z-10 mt-auto pt-6">
              <div className="flex items-center justify-between border-t border-black/5 pt-4 text-xs text-muted-foreground dark:border-white/10">
                <span>One workspace. A smoother day.</span>
                <span className="inline-flex items-center gap-1 font-medium text-primary dark:text-sky-300">
                  Explore Vitala
                  <ArrowUpRight className="size-3.5" strokeWidth={1.9} />
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="relative z-20 flex h-full w-full flex-col justify-center rounded-3xl border border-white/75 bg-white/80 px-5 py-7 shadow-[0_24px_60px_rgba(15,23,42,0.09),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/15 dark:bg-neutral-950/75 dark:shadow-[0_28px_72px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.1)] sm:rounded-[32px] sm:px-8 sm:py-9">
          <Outlet />
        </div>
      </section>
      <footer className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 text-[11.5px] tracking-[-0.01em] text-muted-foreground sm:flex-row">
        <span>© 2026 Vitala</span>
        <span>Healthcare, made simpler.</span>
      </footer>
    </main>
  );
}
