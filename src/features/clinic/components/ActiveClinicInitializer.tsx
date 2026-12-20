import { useEffect } from "react";
import { useAppDispatch } from "@/app/store";
import { useActiveClinic } from "../hooks/useActiveClinic";
import {
  setActiveClinic,
  clearActiveClinic,
} from "../clinicSlice";

export function ActiveClinicInitializer() {
  const dispatch = useAppDispatch();

  const {
    activeMembership,
    isPending,
  } = useActiveClinic();

  useEffect(() => {
    if (isPending) return;

    if (!activeMembership) {
      dispatch(clearActiveClinic());
      return;
    }

    dispatch(setActiveClinic(activeMembership.clinic_id));
  }, [isPending, activeMembership, dispatch]);

  return null;
}