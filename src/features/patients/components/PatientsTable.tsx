
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import type { Patient } from "../patients.type";
import {
  statsContainerVariants,
  statCardVariants,
} from "@/constants/animations";

export default function PatientsTable({
  filteredPatients,
}: {
  filteredPatients: Patient[];
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-150 text-left">
        <thead>
          <tr className="border-b border-black/5 bg-black/2 dark:border-white/10 dark:bg-white/3">
            <th className="h-11 px-6 text-[11px] font-semibold tracking-tight text-muted-foreground">
              Patient
            </th>

            <th className="h-11 text-[11px] font-semibold tracking-tight text-muted-foreground">
              Phone
            </th>

            <th className="h-11 text-[11px] font-semibold tracking-tight text-muted-foreground">
              Email
            </th>

            <th className="h-11 pr-6 text-[11px] font-semibold tracking-tight text-muted-foreground">
              Added
            </th>
          </tr>
        </thead>

        <motion.tbody
          variants={statsContainerVariants}
          initial="hidden"
          animate="visible"
        >
          {filteredPatients.map((patient, index) => (
            <motion.tr
              key={patient.id}
              custom={index}
              variants={statCardVariants}
              className="group border-b border-black/4 transition-colors duration-150 last:border-b-0 hover:bg-white/65 dark:border-white/6 dark:hover:bg-white/5"
            >
              <td className="px-6 py-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/80 bg-brand-100/90 text-[13.5px] font-semibold text-brand-800 shadow-[0_2px_8px_rgba(15,23,42,0.05),inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-white/15 dark:bg-brand-700/40 dark:text-brand-100 dark:shadow-none">
                    {patient.full_name?.charAt(0).toUpperCase() || "U"}
                  </div>

                  <div className="min-w-0">
                    <Link
                      to={`/patients/${patient.id}`}
                      className="text-[13.5px] font-semibold tracking-[-0.01em] text-foreground transition-colors hover:text-brand-700 dark:text-white dark:hover:text-brand-300"
                    >
                      {patient.full_name || "Unnamed patient"}
                    </Link>

                    <p className="mt-0.5 text-[11.5px] text-muted-foreground">
                      Patient ID: {patient.id.slice(0, 8)}
                    </p>
                  </div>
                </div>
              </td>

              <td className="py-4 text-[13.5px] text-muted-foreground">
                {patient.phone || "—"}
              </td>

              <td className="py-4 text-[13.5px] text-muted-foreground">
                {patient.email || "—"}
              </td>

              <td className="py-4 pr-6 text-[13px] font-medium tabular-nums text-muted-foreground">
                {new Date(patient.created_at).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </td>
            </motion.tr>
          ))}
        </motion.tbody>
      </table>
    </div>
  );
}
