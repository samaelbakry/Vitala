import { Building2, Check } from "lucide-react";

import { useAppDispatch } from "@/app/store";
import { useActiveClinic } from "../hooks/useActiveClinic";
import { setActiveClinic } from "../clinicSlice";
import AddClinicDialog from "./AddClinicDialog";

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

export default function ClinicSwitcher({ sidebarOpen }: ClinicSwitcherProps) {
  const dispatch = useAppDispatch();

  const { memberships, activeClinic, activeClinicId, isPending, isError } =
    useActiveClinic();

  if (isPending) {
    return (
      <div className="mx-1 my-2 space-y-2.5 rounded-2xl border border-black/5 bg-white/60 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/4 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
        <div className="h-2.5 w-16 animate-pulse rounded-full bg-black/6 dark:bg-white/10" />
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 animate-pulse rounded-xl bg-black/6 dark:bg-white/10" />
          <div className="flex-1 space-y-1.5">
            <div className="h-3 w-24 animate-pulse rounded-full bg-black/6 dark:bg-white/10" />
            <div className="h-2.5 w-14 animate-pulse rounded-full bg-black/6 dark:bg-white/10" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !activeClinic) return null;

  const handleClinicChange = (clinicId: string | null) => {
    if (!clinicId || clinicId === activeClinicId) return;

    dispatch(setActiveClinic(clinicId));
  };

  if (!sidebarOpen) {
    return (
      <div className="flex flex-col items-center gap-2 px-2 py-2.5">
        <div
          title={activeClinic.name}
          className="group flex h-10 w-10 items-center justify-center rounded-2xl border border-white/80 bg-white/75 text-primary shadow-[0_2px_10px_rgba(15,23,42,0.05),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-sky-300 dark:shadow-[0_4px_12px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.12)] dark:hover:bg-white/15"
        >
          <Building2 size={18} strokeWidth={1.75} />
        </div>

        <AddClinicDialog collapsed />
      </div>
    );
  }

  return (
    <div className="space-y-2.5 px-1 py-1.5">
      <Select value={activeClinicId ?? ""} onValueChange={handleClinicChange}>
        <SelectTrigger className="group h-auto min-h-15 w-full rounded-2xl border border-white/75 bg-white/70 px-3 py-2.5 text-foreground shadow-[0_4px_16px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-200 hover:bg-white/90 focus:border-primary/40 focus:ring-4 focus:ring-primary/15 focus:ring-offset-0 dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:shadow-[0_6px_20px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/[0.1] dark:focus:border-sky-400/40 dark:focus:ring-sky-400/15 [&>svg]:text-muted-foreground">
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-brand-300/30 bg-brand-100/80 text-brand-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-md transition-transform duration-200 group-hover:scale-105 dark:border-white/15 dark:bg-white/10 dark:text-brand-300 dark:shadow-none">
              <Building2 size={17} strokeWidth={1.75} />
            </div>

            <div className="min-w-0 flex-1 text-left">
              <span className="block text-[10.5px] font-medium tracking-tight text-muted-foreground">
                Active clinic
              </span>

              <div className="truncate text-[13px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
                <SelectValue placeholder="Choose clinic">
                  {activeClinic.name}
                </SelectValue>
              </div>
            </div>
          </div>
        </SelectTrigger>

        <SelectContent
          align="start"
          sideOffset={8}
          className="w-(--radix-select-trigger-width) rounded-2xl border border-white/75 bg-white/90 p-1.5 text-foreground shadow-[0_18px_44px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/15 dark:bg-neutral-950/90 dark:text-white dark:shadow-[0_20px_56px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.1)]"
        >
          <div className="flex items-center justify-between px-2.5 py-1.5">
            <p className="text-[11px] font-semibold tracking-tight text-muted-foreground">
              Your clinics
            </p>
            <span className="text-[10.5px] font-medium tabular-nums text-muted-foreground/75">
              {memberships.length}
            </span>
          </div>

          <div className="space-y-1">
            {memberships.map((membership) => {
              const isSelected = membership.clinic_id === activeClinicId;

              return (
                <SelectItem
                  key={membership.id}
                  value={membership.clinic_id}
                  className={`cursor-pointer rounded-xl py-2.5 pl-8 pr-3 transition-all duration-150 ${
                    isSelected
                      ? "border border-brand-300/30 bg-brand-100/75 text-foreground shadow-[0_2px_8px_rgba(15,23,42,0.05),inset_0_1px_0_rgba(255,255,255,0.85)] dark:border-white/15 dark:bg-white/15 dark:text-white"
                      : "border border-transparent hover:bg-black/[0.04] focus:bg-black/[0.04] dark:hover:bg-white/[0.08] dark:focus:bg-white/[0.08]"
                  }`}
                >
                  <div className="flex w-full min-w-0 items-center gap-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-brand-300/30 bg-white/80 text-brand-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] dark:border-white/15 dark:bg-white/10 dark:text-brand-300 dark:shadow-none">
                      <Building2 size={15} strokeWidth={1.8} />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <span className="truncate text-[13px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
                        {membership.clinic.name}
                      </span>

                      <span className="text-[11px] font-medium capitalize text-muted-foreground">
                        {membership.role}
                      </span>
                    </div>

                    {isSelected && (
                      <Check
                        size={15}
                        strokeWidth={2.2}
                        className="shrink-0 text-brand-700 dark:text-brand-300"
                      />
                    )}
                  </div>
                </SelectItem>
              );
            })}
          </div>
        </SelectContent>
      </Select>

      <AddClinicDialog />

      <p className="px-1.5 text-[11px] tracking-[-0.01em] text-muted-foreground/80">
        Switch between your clinics
      </p>
    </div>
  );
}
