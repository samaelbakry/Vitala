import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

export default function DetailSection({
  title,
  description,
  icon: Icon,
  children,
}: {
  title: string;
  description: string;
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <Card className="overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_12px_40px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.08)]">
      <CardHeader className="border-b border-black/5 p-5 dark:border-white/10 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl border border-brand-300/30 bg-brand-100/80 text-brand-700 dark:border-white/15 dark:bg-white/10 dark:text-brand-300">
            <Icon className="size-5" strokeWidth={1.8} />
          </div>

          <div>
            <CardTitle className="text-base font-semibold tracking-[-0.02em] text-foreground dark:text-white">
              {title}
            </CardTitle>
            <CardDescription className="mt-0.5 text-[13px]">
              {description}
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-5 sm:p-6">
        {children}
      </CardContent>
    </Card>
  );
}