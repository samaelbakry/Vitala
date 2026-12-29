import { supabase } from "@/lib/supabase";

import type {
  MonthlyOverviewResponse,
} from "../monthly-overview-types";

export async function getMonthlyClinicOverview(
  clinicId: string,
  month: string,
): Promise<MonthlyOverviewResponse> {
  const { data, error } = await supabase.rpc(
    "get_monthly_clinic_overview",
    {
      p_clinic_id: clinicId,
      p_month: month,
      p_timezone: "Africa/Cairo",
    },
  );

  if (error) {
    throw new Error(error.message);
  }

  return data as MonthlyOverviewResponse;
}