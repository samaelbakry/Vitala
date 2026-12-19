
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { supabase } from "@/lib/supabase";
import { useAppDispatch } from "@/app/store";
import { setSession } from "@/features/auth/authSlice";
import { clearActiveClinic } from "@/features/clinic/clinicSlice";

export function useLogout() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const logout = async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);

    try {
      const { error } = await supabase.auth.signOut();

      if (error) throw error;

      dispatch(setSession(null));
      dispatch(clearActiveClinic());

      queryClient.clear();

      navigate("/login", { replace: true });

      toast.success("Logged out successfully.");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to log out.",
      );
    } finally {
      setIsLoggingOut(false);
    }
  };

  return { logout, isLoggingOut };
}
