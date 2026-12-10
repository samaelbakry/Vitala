
export default function DoctorDetail({
  label,
  value,
}: {
  label: string;
  value: string | null;
}) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="break-all text-xs font-medium text-foreground dark:text-white">
        {value || "Not provided"}
      </span>
    </div>
  );
}