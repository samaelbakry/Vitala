export default function DoctorDetail({
  label,
  value,
}: {
  label: string;
  value: string | null;
}) {
  return (
    <div className="flex flex-col gap-1 rounded-xl border border-black/4 bg-white/50 px-3 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-colors dark:border-white/[0.07] dark:bg-white/2.5 dark:shadow-none sm:flex-row sm:items-center sm:justify-between sm:gap-3">
      <span className="shrink-0 text-[12px] font-medium tracking-[-0.01em] text-muted-foreground">
        {label}
      </span>
      <span
        className={`break-all text-[12.5px] font-semibold tracking-[-0.01em] sm:text-right ${
          value
            ? "text-foreground tabular-nums dark:text-white"
            : "font-medium italic text-muted-foreground/75"
        }`}
      >
        {value || "Not provided"}
      </span>
    </div>
  );
}