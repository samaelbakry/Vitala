export function getVisitStatusStyle(status: string) {
  switch (status) {
    case "completed":
      return "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/15 dark:text-emerald-300";
    case "in_progress":
      return "border-sky-500/20 bg-sky-500/10 text-sky-700 dark:border-sky-400/20 dark:bg-sky-400/15 dark:text-sky-300";
    case "voided":
      return "border-rose-500/20 bg-rose-500/10 text-rose-700 dark:border-rose-400/20 dark:bg-rose-400/15 dark:text-rose-300";
    default:
      return "border-black/10 bg-white/65 text-muted-foreground dark:border-white/10 dark:bg-white/[0.06] dark:text-white/75";
  }
}
