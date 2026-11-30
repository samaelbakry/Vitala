import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { useDeletePatient } from "../hooks/useDeletePatient";
import type { Patient } from "../patients.type";

type DeletePatientButtonProps = {
  patient: Patient;
};

export default function DeletePatientButton({
  patient,
}: DeletePatientButtonProps) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const deleteMutation = useDeletePatient();

  function handleDelete() {
    deleteMutation.mutate(
      {
        clinicId: patient.clinic_id,
        patientId: patient.id,
      },
      {
        onSuccess: () => {
          setOpen(false);
          navigate("/patients");
        },
      },
    );
  }

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger >
        <Button variant="destructive" className="gap-2">
          <Trash2 size={16} />
          Delete patient
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this patient?</AlertDialogTitle>
          <AlertDialogDescription>
            This will permanently delete {patient.full_name} and remove their
            patient record. This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>

        {deleteMutation.isError && (
          <p className="text-sm text-destructive" role="alert">
            {deleteMutation.error.message}
          </p>
        )}

        <AlertDialogFooter>
          <AlertDialogCancel disabled={deleteMutation.isPending}>
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={(event) => {
              event.preventDefault();
              handleDelete();
            }}
            disabled={deleteMutation.isPending}
            className="bg-red-600 text-destructive-foreground hover:bg-destructive text-white"
          >
            {deleteMutation.isPending ? "Deleting..." : "Delete patient"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}