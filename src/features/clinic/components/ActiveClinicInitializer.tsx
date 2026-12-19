import { useAppDispatch } from "@/app/store";
import { useActiveClinic } from "../hooks/useActiveClinic";
import { useEffect } from "react";
import { clearActiveClinic, setActiveClinic } from "../clinicSlice";

export function ActiveClinicInitializer() {
  const dispatch = useAppDispatch();

  const {
    activeMembership,
    activeClinicId,
    isPending,
  } = useActiveClinic();

  useEffect(() => {
    if (isPending) return;

    if (!activeMembership) {
      if (activeClinicId !== null) {
        dispatch(clearActiveClinic());
      }

      return;
    }

    if (activeClinicId !== activeMembership.clinic_id) {
      dispatch(setActiveClinic(activeMembership.clinic_id));
    }
  }, [
    isPending,
    activeMembership,
    activeClinicId,
    dispatch,
  ]);

  return null;
}