import { useQuery } from "@tanstack/react-query";
import { getClinicDoctors } from "../services/patients.services";
import { getDoctorProfileByMembership } from "@/features/doctors/services/doctor.services"

export function useClinicDoctors(clinicId: string) {
  return useQuery({
    queryKey: ["clinic-doctors", clinicId],
    queryFn: () => getClinicDoctors(clinicId),
    enabled: Boolean(clinicId),
  });
}

export function useMyDoctorProfile(
  clinicId: string | null,
  membershipId: string | null,
) {
  return useQuery({
    queryKey: ["my-doctor-profile", clinicId, membershipId],
    queryFn: () =>
      getDoctorProfileByMembership(clinicId!, membershipId!),
    enabled: Boolean(clinicId && membershipId),
  });
}