
import { supabase } from "@/lib/supabase";
import type {
  Prescription,
  PrescriptionFormValues,
} from "../prescriptions-types.ts"

export async function getPrescriptions(
  visitId: string,
): Promise<Prescription[]> {
  const { data, error } = await supabase
    .from("prescriptions")
    .select("*")
    .eq("medical_visit_id", visitId)
    .order("created_at", { ascending: true });

  if (error) throw new Error(error.message);

  return (data ?? []) as Prescription[];
}

export async function createPrescription(
  visitId: string,
  values: PrescriptionFormValues,
): Promise<Prescription> {
  const { data, error } = await supabase
    .from("prescriptions")
    .insert({
      medical_visit_id: visitId,
      medication_name: values.medication_name.trim(),
      dosage: values.dosage || null,
      frequency: values.frequency || null,
      duration: values.duration || null,
      instructions: values.instructions || null,
    })
    .select()
    .single();

  if (error) throw new Error(error.message);

  return data as Prescription;
}

export async function updatePrescription(
  prescriptionId: string,
  values: PrescriptionFormValues,
): Promise<Prescription> {
  const { data, error } = await supabase
    .from("prescriptions")
    .update({
      medication_name: values.medication_name.trim(),
      dosage: values.dosage || null,
      frequency: values.frequency || null,
      duration: values.duration || null,
      instructions: values.instructions || null,
    })
    .eq("id", prescriptionId)
    .select()
    .single();

  if (error) throw new Error(error.message);

  return data as Prescription;
}

export async function deletePrescription(
  prescriptionId: string,
): Promise<void> {
  const { error } = await supabase
    .from("prescriptions")
    .delete()
    .eq("id", prescriptionId);

  if (error) throw new Error(error.message);
}
