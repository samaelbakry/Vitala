
import { motion } from "framer-motion";
import { UserRoundPlus } from "lucide-react";

import {
  fadeUpVariants,
  headerContainerVariants,
  headerItemVariants,
  staggerItemVariants,
} from "@/constants/animations";

import { useActiveClinic } from "@/features/clinic/hooks/useActiveClinic";
import { formatDate } from "@/lib/utils";

import { useClinicInvitations } from "../hooks/useClinicInvitations";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import InvitationStatus from "./InvitationStatus";

export default function InvitedStaffTable() {
  const { activeClinicId } = useActiveClinic();

  const {
    data: invitations = [],
    isPending: isInvitationsPending,
    isError: isInvitationsError,
    error: invitationsError,
    refetch: refetchInvitations,
  } = useClinicInvitations(activeClinicId);

  return (
    <motion.section
      variants={fadeUpVariants}
      initial="hidden"
      animate="visible"
      className="overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/4 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]"
    >
      <motion.div
        variants={headerContainerVariants}
        initial="hidden"
        animate="visible"
        className="flex items-center justify-between border-b border-black/5 p-5 dark:border-white/10 sm:px-6"
      >
        <motion.div variants={headerItemVariants}>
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
        </motion.div>

        <motion.div
          variants={headerItemVariants}
          className="hidden h-10 w-10 items-center justify-center rounded-2xl border border-black/5 bg-white/75 text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-sky-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] sm:flex"
        >
          <UserRoundPlus size={18} strokeWidth={1.75} />
        </motion.div>
      </motion.div>

      {isInvitationsPending ? (
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          className="flex min-h-36 items-center justify-center"
        >
          <div className="h-7 w-7 animate-spin rounded-full border-2 border-primary/20 border-t-primary dark:border-white/15 dark:border-t-sky-400" />
        </motion.div>
      ) : isInvitationsError ? (
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-3 px-5 py-12 text-center"
        >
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
        </motion.div>
      ) : invitations.length === 0 ? (
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          className="flex min-h-44 flex-col items-center justify-center px-5 py-12 text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.7, rotate: -12 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-black/5 bg-white/70 shadow-[0_4px_12px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/6 dark:shadow-none"
          >
            <UserRoundPlus
              size={20}
              strokeWidth={1.7}
              className="text-muted-foreground/75"
            />
          </motion.div>

          <p className="text-[14.5px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
            No invitations yet
          </p>

          <p className="mt-1 max-w-xs text-[13px] text-muted-foreground">
            Invitations you send to new team members will appear here.
          </p>
        </motion.div>
      ) : (
        <div className="overflow-x-auto">
          <Table className="w-full min-w-150">
            <TableHeader>
              <TableRow className="border-b border-black/5 bg-black/2 hover:bg-black/2 dark:border-white/10 dark:bg-white/3 dark:hover:bg-white/3">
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
                <motion.tr
                  key={invitation.id}
                  variants={staggerItemVariants}
                  initial="hidden"
                  animate="visible"
                  className="border-b border-black/4 transition-colors duration-150 last:border-b-0 hover:bg-white/65 dark:border-white/6 dark:hover:bg-white/5"
                >
                  <TableCell className="px-6 py-4">
                    <p className="text-[13.5px] font-medium tracking-[-0.01em] text-foreground dark:text-white">
                      {invitation.email}
                    </p>
                  </TableCell>

                  <TableCell>
                    <span className="inline-flex items-center rounded-full border border-black/5 bg-white/65 px-2.5 py-0.5 text-[11.5px] font-medium capitalize text-muted-foreground dark:border-white/10 dark:bg-white/6">
                      {invitation.role}
                    </span>
                  </TableCell>

                  <TableCell>
                    <InvitationStatus status={invitation.status} />
                  </TableCell>

                  <TableCell className="pr-6 text-[13px] font-medium tabular-nums text-muted-foreground">
                    {formatDate(invitation.expires_at)}
                  </TableCell>
                </motion.tr>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </motion.section>
  );
}
