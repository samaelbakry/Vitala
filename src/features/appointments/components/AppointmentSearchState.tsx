import { CalendarDays } from "lucide-react";

export default function AppointmentSearchState({ search }: { search: string }) {
  return (
    <div className="flex min-h-72 flex-col items-center justify-center px-5 py-14 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-black/5 bg-white/70 shadow-[0_4px_12px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/6 dark:shadow-none">
        <CalendarDays
          size={24}
          strokeWidth={1.6}
          className="text-muted-foreground/70"
        />
      </div>

      <p className="text-[15px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
        {search.trim() ? "No matching appointments" : "No appointments yet"}
      </p>

      <p className="mt-1.5 max-w-xs text-[13px] leading-relaxed text-muted-foreground">
        {search.trim()
          ? "Try searching with another term."
          : "Appointments scheduled for this clinic will appear here."}
      </p>
    </div>
  );
}
