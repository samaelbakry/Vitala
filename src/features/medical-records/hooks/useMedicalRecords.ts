
import { useQuery } from "@tanstack/react-query";
import {
  getMedicalRecordById,
  getMedicalRecordByPatient,
  getMedicalRecords,
} from "../services/medical-records-services"

export const medicalRecordKeys = {
  all: ["medical-records"] as const,
  lists: () => [...medicalRecordKeys.all, "list"] as const,
  list: (clinicId: string, search: string) =>[...medicalRecordKeys.lists(), clinicId, search] as const,
  details: () => [...medicalRecordKeys.all, "detail"] as const,
  detail: (recordId: string) =>[...medicalRecordKeys.details(), recordId] as const,
  patient: (clinicId: string, patientId: string) =>[...medicalRecordKeys.all, "patient", clinicId, patientId] as const,
};

export function useMedicalRecords(
  clinicId: string | null,
  search = "",
) {
  const normalizedSearch = search.trim();

  return useQuery({
    queryKey: medicalRecordKeys.list(
      clinicId ?? "",
      normalizedSearch,
    ),
    queryFn: () => getMedicalRecords(clinicId!, normalizedSearch),
    enabled: Boolean(clinicId),
  });
}

export function useMedicalRecordById(recordId: string | null) {
  return useQuery({
    queryKey: medicalRecordKeys.detail(recordId ?? ""),
    queryFn: () => getMedicalRecordById(recordId!),
    enabled: Boolean(recordId),
  });
}

export function useMedicalRecordByPatient(
  clinicId: string | null,
  patientId: string | null,
) {
  return useQuery({
    queryKey: medicalRecordKeys.patient(
      clinicId ?? "",
      patientId ?? "",
    ),
    queryFn: () =>
      getMedicalRecordByPatient(clinicId!, patientId!),
    enabled: Boolean(clinicId && patientId),
  });
}
