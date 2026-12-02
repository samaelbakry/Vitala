import { Building2, Check } from "lucide-react";

import { useAppDispatch } from "@/app/store";
import { useActiveClinic } from "../hooks/useActiveClinic";
import { setActiveClinic } from "../clinicSlice";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ClinicSwitcherProps {
  sidebarOpen: boolean;
}

export default function ClinicSwitcher({
  sidebarOpen,
}: ClinicSwitcherProps) {
  const dispatch = useAppDispatch();

  const {
    memberships,
    activeClinic,
    isPending,
    isError,
  } = useActiveClinic();

  if (isPending) {
    return (
      <div className="mx-1 my-2 space-y-2.5 rounded-2xl border border-black/5 bg-white/60 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
        <div className="h-2.5 w-16 animate-pulse rounded-full bg-black/[0.06] dark:bg-white/10" />
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 animate-pulse rounded-xl bg-black/[0.06] dark:bg-white/10" />
          <div className="flex-1 space-y-1.5">
            <div className="h-3 w-24 animate-pulse rounded-full bg-black/[0.06] dark:bg-white/10" />
            <div className="h-2.5 w-14 animate-pulse rounded-full bg-black/[0.06] dark:bg-white/10" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !activeClinic) return null;

  const handleClinicChange = (clinicId: string | null) => {
    if (!clinicId) return;

    dispatch(setActiveClinic(clinicId));
  };

  if (!sidebarOpen) {
    return (
      <div className="flex justify-center px-2 py-2.5">
        <div
          title={activeClinic.name}
          className="group flex h-10 w-10 items-center justify-center rounded-2xl border border-white/80 bg-white/75 text-primary shadow-[0_2px_10px_rgba(15,23,42,0.05),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-sky-300 dark:shadow-[0_4px_12px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.12)] dark:hover:bg-white/15"
        >
          <Building2 size={18} strokeWidth={1.75} />
        </div>
      </div>
    );
  }

  return (
    <div className="px-1 py-1.5">

      <Select
        value={activeClinic.name}
        onValueChange={handleClinicChange}
      >
        <SelectTrigger className="group h-auto min-h-[60px] w-full rounded-2xl border border-white/75 bg-white/70 px-3 py-2.5 text-foreground shadow-[0_4px_16px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl transition-all duration-200 hover:bg-white/90 focus:ring-2 focus:ring-primary/25 focus:ring-offset-0 dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:shadow-[0_6px_20px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/[0.1] dark:focus:ring-sky-400/25 [&>svg]:text-muted-foreground">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-transform duration-200 group-hover:scale-105 dark:border-sky-400/20 dark:bg-sky-400/15 dark:text-sky-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
              <Building2 size={17} strokeWidth={1.75} />
            </div>

            <div className="min-w-0 flex-1 text-left">
              <span className="block text-[10.5px] font-medium tracking-tight text-muted-foreground">
                Active clinic
              </span>

              <div className="truncate text-[13px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
                <SelectValue placeholder="Choose clinic" />
              </div>
            </div>
          </div>
        </SelectTrigger>

        <SelectContent
          align="start"
          sideOffset={8}
          className="w-[var(--radix-select-trigger-width)] rounded-2xl border border-white/70 bg-white/85 p-1.5 text-foreground shadow-[0_18px_44px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/15 dark:bg-neutral-950/85 dark:text-white dark:shadow-[0_20px_56px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.1)]"
        >
          <div className="px-2.5 py-1.5">
            <p className="text-[11px] font-semibold tracking-tight text-muted-foreground">
              Your clinics
            </p>
          </div>

          {memberships.map((membership) => {
            const isSelected = membership.clinic.name === activeClinic.name;

            return (
              <SelectItem
                key={membership.id}
                value={membership.clinic.name}
                className={`mb-1 cursor-pointer rounded-xl py-2.5 pl-8 pr-3 transition-colors last:mb-0 ${
                  isSelected
                    ? "bg-white/90 text-foreground shadow-[0_2px_8px_rgba(15,23,42,0.05),inset_0_1px_0_rgba(255,255,255,0.85)] dark:bg-white/15 dark:text-white"
                    : "hover:bg-black/[0.04] focus:bg-black/[0.04] dark:hover:bg-white/[0.08] dark:focus:bg-white/[0.08]"
                }`}
              >
                <div className="flex w-full min-w-0 items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-primary/10 text-primary dark:border-sky-400/20 dark:bg-sky-400/15 dark:text-sky-300">
                    <Building2 size={15} strokeWidth={1.8} />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="truncate text-[13px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
                      {membership.clinic.name}
                    </span>

                    <span className="text-[11px] capitalize text-muted-foreground">
                      {membership.role}
                    </span>
                  </div>

                  {isSelected && (
                    <Check
                      size={15}
                      strokeWidth={2.2}
                      className="shrink-0 text-primary dark:text-sky-400"
                    />
                  )}
                </div>
              </SelectItem>
            );
          })}
        </SelectContent>
      </Select>

      <p className="mt-2 px-1.5 text-[11px] tracking-[-0.01em] text-muted-foreground/80">
        Switch between your clinics
      </p>
    </div>
  );
}