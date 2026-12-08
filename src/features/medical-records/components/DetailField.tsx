
export default 
function DetailField({
  label,
  value,
}: {
  label: string;
  value: string | null;
}) {
  return (
    <div className="space-y-2 rounded-2xl border border-black/5 bg-white/55 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] dark:border-white/[0.08] dark:bg-white/[0.03]">
      <p className="text-[11px] font-medium tracking-wide text-muted-foreground">
        {label}
      </p>

      <p className="whitespace-pre-wrap text-[13.5px] leading-relaxed text-foreground dark:text-white">
        {value || "Not provided"}
      </p>
    </div>
  );
}
