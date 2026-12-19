
import { useEffect } from "react";
import { useAppDispatch } from "../../../app/store";
import { setSession, setInitialized } from "../authSlice";
import { supabase } from "../../../lib/supabase";

export default function AuthInitializer() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    let mounted = true;
    let authEventReceived = false;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      authEventReceived = true;

      if (mounted) {
        dispatch(setSession(session));
      }
    });

    const initializeAuth = async () => {
      try {
        const { data, error } = await supabase.auth.getSession();

        if (error) throw error;

        if (mounted && !authEventReceived) {
          dispatch(setSession(data.session));
        }
      } catch (error) {
        console.error("Auth initialization failed:", error);
        if (mounted && !authEventReceived) {
          dispatch(setSession(null));
        }
      } finally {
        if (mounted) {
          dispatch(setInitialized());
        }
      }
    };

    initializeAuth();

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [dispatch]);

  return null;
}
