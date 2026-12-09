import { supabase } from "@/lib/supabase";
import type {
  MedicalVisit,
  MedicalVisitAuditLog,
  MedicalVisitFormValues,
} from "../medical-records-types";

export async function getMedicalVisits(
  recordId: string,
): Promise<MedicalVisit[]> {
  const { data, error } = await supabase
    .from("medical_visits")
    .select("*")
    .eq("medical_record_id", recordId)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);

  return (data ?? []) as MedicalVisit[];
}

export async function getMedicalVisitById(
  visitId: string,
): Promise<MedicalVisit | null> {
  const { data, error } = await supabase
    .from("medical_visits")
    .select("*")
    .eq("id", visitId)
    .maybeSingle();

  if (error) throw new Error(error.message);

  return data as MedicalVisit | null;
}

export async function updateMedicalVisit(
  visitId: string,
  values: MedicalVisitFormValues,
): Promise<MedicalVisit> {
  const { data, error } = await supabase
    .from("medical_visits")
    .update({
      diagnosis: values.diagnosis || null,
      symptoms: values.symptoms || null,
      examination_notes: values.examination_notes || null,
      treatment_plan: values.treatment_plan || null,
      follow_up_notes: values.follow_up_notes || null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", visitId)
    .eq("status", "in_progress")
    .select()
    .single();

  if (error) throw new Error(error.message);

  return data as MedicalVisit;
}

export async function completeMedicalVisit(visitId: string): Promise<string> {
  const { data, error } = await supabase.rpc("complete_medical_visit", {
    p_visit_id: visitId,
  });

  if (error) throw new Error(error.message);

  return data as string;
}

export async function amendCompletedMedicalVisit(
  visitId: string,
  values: MedicalVisitFormValues,
  reason: string,
): Promise<string> {
  const { data, error } = await supabase.rpc("amend_completed_medical_visit", {
    p_visit_id: visitId,
    p_diagnosis: values.diagnosis || null,
    p_symptoms: values.symptoms || null,
    p_examination_notes: values.examination_notes || null,
    p_treatment_plan: values.treatment_plan || null,
    p_follow_up_notes: values.follow_up_notes || null,
    p_reason: reason,
  });

  if (error) throw new Error(error.message);

  return data as string;
}

export async function voidMedicalVisit(
  visitId: string,
  reason: string,
): Promise<string> {
  const { data, error } = await supabase.rpc("void_medical_visit", {
    p_visit_id: visitId,
    p_reason: reason,
  });

  if (error) throw new Error(error.message);

  return data as string;
}

export async function getMedicalVisitAuditLogs(
  visitId: string,
): Promise<MedicalVisitAuditLog[]> {
  const { data, error } = await supabase
    .from("medical_visit_audit_logs")
    .select("*")
    .eq("medical_visit_id", visitId)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);

  return (data ?? []) as MedicalVisitAuditLog[];
}

export async function startMedicalVisit(
  visitId: string,
): Promise<MedicalVisit> {
  const { data, error } = await supabase
    .from("medical_visits")
    .update({
      status: "in_progress",
      updated_at: new Date().toISOString(),
    })
    .eq("id", visitId)
    .eq("status", "pending")
    .select()
    .maybeSingle();

  if (error) {
    console.error("Start medical visit:", error);
    throw new Error(error.message);
  }

  if (!data) {
    throw new Error(
      "This visit has already started or is no longer pending.",
    );
  }

  return data as MedicalVisit;
}

export async function getMedicalVisitByAppointment(
  appointmentId: string,
): Promise<MedicalVisit | null> {
  const { data, error } = await supabase
    .from("medical_visits")
    .select("*")
    .eq("appointment_id", appointmentId)
    .maybeSingle();

  if (error) throw new Error(error.message);

  return data as MedicalVisit | null;
}
