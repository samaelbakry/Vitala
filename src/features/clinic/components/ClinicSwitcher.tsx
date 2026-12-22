import { Building2 } from "lucide-react";

import { useAppDispatch } from "@/app/store";
import { setActiveClinic } from "../clinicSlice";
import { useActiveClinic } from "../hooks/useActiveClinic";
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

  const {
    memberships,
    role,
    activeClinic,
    activeClinicId,
    isPending,
    isError,
  } = useActiveClinic();

  const isAdmin = role === "admin";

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

        {isAdmin && <AddClinicDialog collapsed />}
      </div>
    );
  }

  return (
    <div className="space-y-2.5 px-1 py-1.5">
      <p className="px-1.5 text-[11px] tracking-[-0.01em] text-muted-foreground/80">
        Switch between your clinics
      </p>
      <Select value={activeClinicId ?? ""} onValueChange={handleClinicChange}>
        <SelectTrigger className="group h-auto min-h-15 w-full rounded-2xl border border-black/[0.07] bg-white px-3 py-2.5 text-foreground shadow-[0_2px_8px_rgba(15,23,42,0.05)] transition-[background-color,border-color,box-shadow] duration-150 hover:border-black/12 hover:shadow-[0_4px_14px_rgba(15,23,42,0.08)] focus:ring-4 focus:ring-primary/15 focus:ring-offset-0 data-[state=open]:border-primary/40 dark:border-white/10 dark:bg-white/6 dark:hover:bg-white/9 [&>svg]:text-muted-foreground [&>svg]:transition-transform [&>svg]:duration-200 data-[state=open]:[&>svg]:rotate-180">
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700 dark:bg-white/10 dark:text-brand-300">
              <Building2 size={17} strokeWidth={1.75} />
            </div>
            <div className="min-w-0 flex-1 text-left">
              <span className="block text-[10.5px] font-medium text-muted-foreground">
                Active clinic
              </span>
              <div className="truncate text-[13px] font-semibold">
                <SelectValue placeholder="Choose clinic">
                  {activeClinic?.name}
                </SelectValue>
              </div>
            </div>
          </div>
        </SelectTrigger>

        <SelectContent
          alignItemWithTrigger={false}
          side="bottom"
          align="start"
          sideOffset={6}
          className="clinic-menu w-(--anchor-width) max-h-[min(20rem,var(--available-height))] rounded-2xl border border-black/[0.07] bg-white p-1 shadow-[0_16px_40px_-8px_rgba(15,23,42,0.18)] dark:border-white/10 dark:bg-neutral-900"
        >
          <div className="flex items-center justify-between px-2.5 py-1.5 text-[11px] font-semibold text-muted-foreground">
            <span>Your clinics</span>
            <span className="tabular-nums">{memberships.length}</span>
          </div>

          {memberships.map((membership) => (
            <SelectItem
              key={membership.id}
              value={membership.clinic_id}
              className="cursor-pointer rounded-xl py-2 pl-2 pr-8 transition-colors duration-100 focus:bg-black/4 data-[state=checked]:bg-brand-100/70 dark:focus:bg-white/8 dark:data-[state=checked]:bg-white/12"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-700 dark:bg-white/10 dark:text-brand-300">
                  <Building2 size={15} strokeWidth={1.8} />
                </div>
                <div className="flex min-w-0 flex-col text-left">
                  <span className="truncate text-[13px] font-semibold">
                    {membership.clinic.name}
                  </span>
                  <span className="text-[11px] font-medium capitalize text-muted-foreground">
                    {membership.role}
                  </span>
                </div>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {isAdmin && sidebarOpen && <AddClinicDialog />}
    </div>
  );
}
