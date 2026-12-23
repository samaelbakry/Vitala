
export default function InvitedStaffSkeleton() {
  return (
    <div className="space-y-4 rounded-3xl border border-black/5 bg-white/70 p-6 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
      <div className="h-5 w-40 animate-pulse rounded-lg bg-muted" />

      <div className="h-4 w-64 animate-pulse rounded-lg bg-muted/70" />

      <div className="space-y-3 pt-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="h-14 animate-pulse rounded-xl bg-muted/60"
          />
        ))}
      </div>
    </div>
  );
}