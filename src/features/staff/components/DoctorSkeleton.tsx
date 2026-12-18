
export default function DoctorSkeleton() {
  return (
    <div className="animate-pulse rounded-3xl border border-white/70 bg-white/80 p-6 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] dark:border-white/10 dark:bg-white/5 dark:shadow-none">
      <div className="flex items-center gap-4 border-b border-black/5 pb-5 dark:border-white/10">
        <div className="h-14 w-14 rounded-2xl bg-black/5 dark:bg-white/10" />
        <div className="space-y-2">
          <div className="h-4 w-40 rounded-lg bg-black/5 dark:bg-white/10" />
          <div className="h-3 w-28 rounded-lg bg-black/5 dark:bg-white/10" />
        </div>
      </div>
      <div className="mt-5 space-y-2.5">
        <div className="h-9 rounded-xl bg-black/5 dark:bg-white/10" />
        <div className="h-9 rounded-xl bg-black/5 dark:bg-white/10" />
        <div className="h-9 rounded-xl bg-black/5 dark:bg-white/10" />
      </div>
    </div>
  );
}