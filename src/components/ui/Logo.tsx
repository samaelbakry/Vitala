import { Activity } from "lucide-react";

type LogoProps = {
  light?: boolean;
  iconOnly?: boolean;
};

export default function Logo({ light = false, iconOnly = false }: LogoProps) {
  return (
    <div className="group inline-flex select-none items-center gap-2.5 sm:gap-3">
      <span
        className={`relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-2xl border backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 group-hover:scale-105 sm:h-10 sm:w-10 ${
          light
            ? "border-white/15 bg-white/10 shadow-[0_6px_18px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.16)]"
            : "border-white/80 bg-gradient-to-br from-white/90 via-brand-100/80 to-brand-200/60 shadow-[0_6px_18px_rgba(15,23,42,0.07),inset_0_1px_0_rgba(255,255,255,0.95)] dark:border-white/15 dark:from-white/15 dark:via-brand-900/50 dark:to-brand-950/70 dark:shadow-[0_6px_18px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.15)]"
        }`}
        aria-hidden="true"
      >
        <span className="pointer-events-none absolute inset-x-1.5 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent dark:via-white/30" />

        <Activity
          className={`h-[19px] w-[19px] transition-transform duration-300 group-hover:scale-105 sm:h-5 sm:w-5 ${
            light
              ? "text-sky-300"
              : "text-brand-800 dark:text-sky-300"
          }`}
          strokeWidth={1.9}
        />
      </span>

      {!iconOnly && (
        <span
          className={`text-[19px] font-semibold tracking-[-0.04em] transition-colors duration-300 sm:text-[21px] ${
            light
              ? "text-white"
              : "text-foreground dark:text-white"
          }`}
        >
          Vitala
          <span
            className={
              light
                ? "text-sky-400"
                : "text-brand-700 dark:text-sky-400"
            }
          >
            .
          </span>
        </span>
      )}
    </div>
  );
}