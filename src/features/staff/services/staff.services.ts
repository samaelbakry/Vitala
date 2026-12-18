
import { supabase } from "@/lib/supabase";
import type { ClinicStaffMember } from "../staff.type";

export async function getClinicStaff(
  clinicId: string,
): Promise<ClinicStaffMember[]> {
  const { data, error } = await supabase
    .from("clinic_members")
    .select(`
      id,
      clinic_id,
      user_id,
      role,
      status,
      created_at,
      profile:profiles (
        id,
        full_name
      )
    `)
    .eq("clinic_id", clinicId)
    .eq("status", "active")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as unknown as ClinicStaffMember[];
}

export async function removeClinicDoctor(
  clinicId: string,
  membershipId: string,
) {
  const { error } = await supabase.rpc("remove_clinic_doctor", {
    p_clinic_id: clinicId,
    p_membership_id: membershipId,
  });

  if (error) {
    throw new Error(error.message);
  }
}

export async function hasSuspendedMembership(
  userId: string,
): Promise<boolean> {
  const { data, error } = await supabase
    .from("clinic_members")
    .select("id")
    .eq("user_id", userId)
    .eq("status", "suspended")
    .limit(1)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return Boolean(data);
}
