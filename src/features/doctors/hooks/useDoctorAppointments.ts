import { useQuery } from "@tanstack/react-query";
import { getDoctorAppointments, getDoctorProfileId } from "../services/doctor.services";

export const doctorAppointmentKeys = {
  all: ["doctor-appointments"] as const,
  profile: (membershipId: string) => [...doctorAppointmentKeys.all, "profile", membershipId] as const,
  list: (clinicId: string, doctorId: string) => [...doctorAppointmentKeys.all, "list", clinicId, doctorId] as const,
};

export function useDoctorProfileId(membershipId: string | null) {
  return useQuery({
    queryKey: doctorAppointmentKeys.profile(membershipId ?? ""),
    queryFn: () => getDoctorProfileId(membershipId!),
    enabled: Boolean(membershipId),
  });
}

export function useDoctorAppointments(
  clinicId: string | null,
  doctorId: string | null,
) {
  return useQuery({
    queryKey: doctorAppointmentKeys.list(clinicId ?? "", doctorId ?? ""),
    queryFn: () => getDoctorAppointments(clinicId!, doctorId!),
    enabled: Boolean(clinicId && doctorId),
  });
}