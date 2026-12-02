import {
  Search,
  Stethoscope,
  UserRound,
  UserRoundPlus,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { UserRole } from "@/features/auth/types/role.type";
import { useClinicStaff } from "../hooks/useClinicStaff";
import { useActiveClinic } from "@/features/clinic/hooks/useActiveClinic";
import InviteStaffDialog from "../components/InviteStaffDialog";
import { useClinicInvitations } from "../hooks/useClinicInvitations";
import InvitationStatus from "../components/InvitationStatus";

const roleLabels: Record<UserRole, string> = {
  admin: "Admin",
  doctor: "Doctor",
  receptionist: "Receptionist",
};

const roleStyles: Record<UserRole, string> = {
  admin:
    "border-primary/20 bg-primary/10 text-primary dark:border-sky-400/20 dark:bg-sky-400/15 dark:text-sky-300",
  doctor:
    "border-indigo-500/20 bg-indigo-500/10 text-indigo-700 dark:border-indigo-400/20 dark:bg-indigo-400/15 dark:text-indigo-300",
  receptionist:
    "border-amber-500/20 bg-amber-500/10 text-amber-700 dark:border-amber-400/20 dark:bg-amber-400/15 dark:text-amber-300",
};

export default function StaffPage() {
  const [search, setSearch] = useState("");
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const { activeClinicId } = useActiveClinic();

  const {
    data: staff = [],
    isPending,
    isError,
    error,
    refetch,
  } = useClinicStaff();

  const {
    data: invitations = [],
    isPending: isInvitationsPending,
    isError: isInvitationsError,
    error: invitationsError,
    refetch: refetchInvitations,
  } = useClinicInvitations(activeClinicId);

  const filteredStaff = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    if (!searchValue) return staff;

    return staff.filter((member) => {
      const name = member.profile?.full_name ?? "";
      return (
        name.toLowerCase().includes(searchValue) ||
        member.role.toLowerCase().includes(searchValue)
      );
    });
  }, [staff, search]);

  const activeCount = staff.filter(
    (member) => member.status === "active",
  ).length;

  const doctorCount = staff.filter(
    (member) => member.role === "doctor" && member.status === "active",
  ).length;

  const receptionistCount = staff.filter(
    (member) => member.role === "receptionist" && member.status === "active",
  ).length;

  if (isPending) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <div className="h-9 w-9 animate-spin rounded-full border-[3px] border-primary/20 border-t-primary dark:border-white/15 dark:border-t-sky-400" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center gap-4 rounded-3xl border border-rose-500/20 bg-rose-500/10 p-8 text-center shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-2xl backdrop-saturate-150 dark:border-rose-400/20 dark:bg-rose-500/15 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35)]">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-500/20 bg-white/70 dark:border-rose-400/20 dark:bg-white/10">
          <Users size={20} strokeWidth={1.8} className="text-rose-600 dark:text-rose-400" />
        </div>

        <p className="text-[13.5px] font-medium text-foreground dark:text-white">
          {error.message || "Unable to load clinic staff."}
        </p>

        <button
          type="button"
          onClick={() => refetch()}
          className="rounded-full bg-primary/90 px-5 py-2 text-[13px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_8px_20px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all hover:scale-[1.02] hover:bg-primary active:scale-[0.98]"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 pb-8">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-3 py-1 text-[11px] font-semibold tracking-tight text-primary shadow-[0_2px_8px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.06] dark:text-sky-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <span className="h-1.5 w-1.5 rounded-full bg-primary dark:bg-sky-400" />
            Team management
          </div>

          <h1 className="text-2xl font-semibold tracking-[-0.03em] text-foreground dark:text-white sm:text-3xl">
            Staff Directory
          </h1>

          <p className="mt-1.5 text-[13.5px] tracking-[-0.01em] text-muted-foreground">
            Manage your clinic team and their roles.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsInviteOpen((prev) => !prev)}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-primary/90 px-5 text-[13px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_8px_20px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:scale-[1.02] hover:bg-primary active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 dark:shadow-[0_8px_24px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.2)]"
        >
          <UserRoundPlus size={16} strokeWidth={1.85} />
          Invite staff
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            label: "Total members",
            value: staff.length,
            icon: Users,
          },
          {
            label: "Active doctors",
            value: doctorCount,
            icon: Stethoscope,
          },
          {
            label: "Active receptionists",
            value: receptionistCount,
            icon: UserRound,
          },
        ].map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="group relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 p-5 shadow-[0_8px_28px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/85 hover:shadow-[0_14px_36px_rgba(15,23,42,0.07),inset_0_1px_0_rgba(255,255,255,0.95)] dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_10px_30px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:border-white/20 dark:hover:bg-white/[0.07]"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-sky-400/15 blur-2xl transition-opacity duration-300 group-hover:opacity-100 dark:bg-sky-500/10" />

              <div className="relative flex items-center justify-between">
                <p className="text-[13.5px] font-medium tracking-[-0.01em] text-muted-foreground">
                  {stat.label}
                </p>

                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-black/5 bg-white/75 text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-sky-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                  <Icon size={18} strokeWidth={1.75} />
                </div>
              </div>

              <p className="relative mt-5 text-[34px] font-semibold tracking-[-0.04em] text-foreground tabular-nums dark:text-white">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      <section className="overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]">
        <div className="flex flex-col gap-4 border-b border-black/5 p-5 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-base font-semibold tracking-[-0.02em] text-foreground dark:text-white">
                Team members
              </h2>

              <span className="rounded-full border border-primary/15 bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:border-sky-400/20 dark:bg-sky-400/15 dark:text-sky-300 dark:shadow-none">
                {staff.length}
              </span>
            </div>

            <p className="mt-1 text-[13px] tracking-[-0.01em] text-muted-foreground">
              {activeCount} active members in your clinic
            </p>
          </div>

          <div className="relative w-full sm:w-64 md:w-72">
            <Search
              size={16}
              strokeWidth={1.8}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/75"
            />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search staff..."
              className="h-10 w-full rounded-full border border-black/10 bg-white/70 pl-10 pr-4 text-[13.5px] tracking-[-0.01em] text-foreground shadow-[0_2px_10px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl outline-none transition-all placeholder:text-muted-foreground/60 focus:border-primary/40 focus:bg-white focus:ring-4 focus:ring-primary/10 dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:focus:border-sky-400/40 dark:focus:bg-white/[0.1] dark:focus:ring-sky-400/15"
            />
          </div>
        </div>

        {filteredStaff.length === 0 ? (
          <div className="flex min-h-72 flex-col items-center justify-center px-5 py-14 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-black/5 bg-white/70 shadow-[0_4px_12px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.06] dark:shadow-none">
              {search ? (
                <Search
                  size={24}
                  strokeWidth={1.6}
                  className="text-muted-foreground/70"
                />
              ) : (
                <Users
                  size={24}
                  strokeWidth={1.6}
                  className="text-muted-foreground/70"
                />
              )}
            </div>

            <p className="text-[15px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
              {staff.length === 0 ? "No staff members yet" : "No results found"}
            </p>

            <p className="mt-1.5 max-w-xs text-[13px] leading-relaxed text-muted-foreground">
              {staff.length === 0
                ? "Your clinic team members will appear here."
                : "Try searching with another name or role."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table className="w-full min-w-[650px]">
              <TableHeader>
                <TableRow className="border-b border-black/5 bg-black/[0.02] hover:bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.03] dark:hover:bg-white/[0.03]">
                  <TableHead className="h-11 px-6 text-[11px] font-semibold tracking-tight text-muted-foreground">
                    Member
                  </TableHead>
                  <TableHead className="h-11 text-[11px] font-semibold tracking-tight text-muted-foreground">
                    Role
                  </TableHead>
                  <TableHead className="h-11 text-[11px] font-semibold tracking-tight text-muted-foreground">
                    Status
                  </TableHead>
                  <TableHead className="h-11 pr-6 text-[11px] font-semibold tracking-tight text-muted-foreground">
                    Joined
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {filteredStaff.map((member) => (
                  <TableRow
                    key={member.id}
                    className="border-b border-black/[0.04] transition-colors duration-150 last:border-b-0 hover:bg-white/65 dark:border-white/[0.06] dark:hover:bg-white/[0.05]"
                  >
                    <TableCell className="px-6 py-4">
                      <div className="flex items-center gap-3.5">
                        {member.profile?.avatar_url ? (
                          <img
                            src={member.profile.avatar_url}
                            alt=""
                            className="h-10 w-10 shrink-0 rounded-full border border-white/80 object-cover shadow-[0_2px_8px_rgba(15,23,42,0.06)] dark:border-white/15"
                          />
                        ) : (
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/80 bg-primary/10 text-[13.5px] font-semibold text-primary shadow-[0_2px_8px_rgba(15,23,42,0.05),inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-white/15 dark:bg-sky-400/15 dark:text-sky-300 dark:shadow-none">
                            {member.profile?.full_name
                              ?.charAt(0)
                              .toUpperCase() ?? "U"}
                          </div>
                        )}

                        <div className="min-w-0">
                          <p className="text-[13.5px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
                            {member.profile?.full_name || "Unnamed member"}
                          </p>
                          <p className="mt-0.5 text-[11.5px] text-muted-foreground">
                            ID: {member.user_id.slice(0, 8)}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell>
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11.5px] font-medium tracking-[-0.01em] shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] backdrop-blur-md dark:shadow-none ${roleStyles[member.role]}`}
                      >
                        {roleLabels[member.role]}
                      </span>
                    </TableCell>

                    <TableCell>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11.5px] font-medium tracking-[-0.01em] shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] backdrop-blur-md dark:shadow-none ${
                          member.status === "active"
                            ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/15 dark:text-emerald-300"
                            : member.status === "invited"
                              ? "border-amber-500/20 bg-amber-500/10 text-amber-700 dark:border-amber-400/20 dark:bg-amber-400/15 dark:text-amber-300"
                              : "border-rose-500/20 bg-rose-500/10 text-rose-700 dark:border-rose-400/20 dark:bg-rose-400/15 dark:text-rose-300"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            member.status === "active"
                              ? "bg-emerald-500"
                              : member.status === "invited"
                                ? "bg-amber-500"
                                : "bg-rose-500"
                          }`}
                        />
                        <span className="capitalize">{member.status}</span>
                      </span>
                    </TableCell>

                    <TableCell className="pr-6 text-[13px] font-medium tabular-nums text-muted-foreground">
                      {new Date(member.created_at).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </section>

      <section className="overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]">
        <div className="flex items-center justify-between border-b border-black/5 p-5 dark:border-white/10 sm:px-6">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-base font-semibold tracking-[-0.02em] text-foreground dark:text-white">
                Invitations
              </h2>

              <span className="rounded-full border border-primary/15 bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:border-sky-400/20 dark:bg-sky-400/15 dark:text-sky-300 dark:shadow-none">
                {invitations.length}
              </span>
            </div>

            <p className="mt-1 text-[13px] tracking-[-0.01em] text-muted-foreground">
              Track invitations sent to your clinic team.
            </p>
          </div>

          <div className="hidden h-10 w-10 items-center justify-center rounded-2xl border border-black/5 bg-white/75 text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-sky-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] sm:flex">
            <UserRoundPlus size={18} strokeWidth={1.75} />
          </div>
        </div>

        {isInvitationsPending ? (
          <div className="flex min-h-36 items-center justify-center">
            <div className="h-7 w-7 animate-spin rounded-full border-2 border-primary/20 border-t-primary dark:border-white/15 dark:border-t-sky-400" />
          </div>
        ) : isInvitationsError ? (
          <div className="flex flex-col items-center gap-3 px-5 py-12 text-center">
            <p className="text-[13.5px] text-muted-foreground">
              {invitationsError.message || "Unable to load invitations."}
            </p>

            <button
              type="button"
              onClick={() => refetchInvitations()}
              className="rounded-full bg-primary/90 px-5 py-2 text-[13px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_6px_18px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-md transition-all hover:scale-[1.02] hover:bg-primary active:scale-[0.98]"
            >
              Try again
            </button>
          </div>
        ) : invitations.length === 0 ? (
          <div className="flex min-h-44 flex-col items-center justify-center px-5 py-12 text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-black/5 bg-white/70 shadow-[0_4px_12px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.06] dark:shadow-none">
              <UserRoundPlus
                size={20}
                strokeWidth={1.7}
                className="text-muted-foreground/75"
              />
            </div>

            <p className="text-[14.5px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
              No invitations yet
            </p>

            <p className="mt-1 max-w-xs text-[13px] text-muted-foreground">
              Invitations you send to new team members will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table className="w-full min-w-[600px]">
              <TableHeader>
                <TableRow className="border-b border-black/5 bg-black/[0.02] hover:bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.03] dark:hover:bg-white/[0.03]">
                  <TableHead className="h-11 px-6 text-[11px] font-semibold tracking-tight text-muted-foreground">
                    Email
                  </TableHead>
                  <TableHead className="h-11 text-[11px] font-semibold tracking-tight text-muted-foreground">
                    Role
                  </TableHead>
                  <TableHead className="h-11 text-[11px] font-semibold tracking-tight text-muted-foreground">
                    Status
                  </TableHead>
                  <TableHead className="h-11 pr-6 text-[11px] font-semibold tracking-tight text-muted-foreground">
                    Expires
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {invitations.map((invitation) => (
                  <TableRow
                    key={invitation.id}
                    className="border-b border-black/[0.04] transition-colors duration-150 last:border-b-0 hover:bg-white/65 dark:border-white/[0.06] dark:hover:bg-white/[0.05]"
                  >
                    <TableCell className="px-6 py-4">
                      <p className="text-[13.5px] font-medium tracking-[-0.01em] text-foreground dark:text-white">
                        {invitation.email}
                      </p>
                    </TableCell>

                    <TableCell>
                      <span className="inline-flex items-center rounded-full border border-black/5 bg-white/65 px-2.5 py-0.5 text-[11.5px] font-medium capitalize text-muted-foreground dark:border-white/10 dark:bg-white/[0.06]">
                        {invitation.role}
                      </span>
                    </TableCell>

                    <TableCell>
                      <InvitationStatus status={invitation.status} />
                    </TableCell>

                    <TableCell className="pr-6 text-[13px] font-medium tabular-nums text-muted-foreground">
                      {new Date(invitation.expires_at).toLocaleDateString(
                        "en-GB",
                        {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        },
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </section>

      {activeClinicId && (
        <InviteStaffDialog
          clinicId={activeClinicId}
          onOpenChange={setIsInviteOpen}
          open={isInviteOpen}
        />
      )}
    </div>
  );
}