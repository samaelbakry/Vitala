
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  MailWarning,
} from "lucide-react";

import { supabase } from "@/lib/supabase";
import { acceptStaffInvitation } from "../services/invitations.services";

type InvitationStatus = "form" | "success" | "error";

interface AcceptInvitationFormValues {
  password: string;
  confirmPassword: string;
}

export default function AcceptInvitationPage() {
  const [searchParams] = useSearchParams();

  const invitationId = searchParams.get("invitation_id");
  const token = searchParams.get("token");

  const [status, setStatus] = useState<InvitationStatus>(
    invitationId && token ? "form" : "error",
  );

  const [errorMessage, setErrorMessage] = useState(
    invitationId && token
      ? ""
      : "The invitation link is invalid or incomplete.",
  );

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AcceptInvitationFormValues>({
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(values: AcceptInvitationFormValues) {
    if (!invitationId || !token) {
      setErrorMessage("The invitation link is invalid or incomplete.");
      setStatus("error");
      return;
    }

    setErrorMessage("");

    try {
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError || !session) {
        throw new Error(
          "Your invitation session is missing or has expired. Please open the invitation link again.",
        );
      }

      const { error: passwordError } = await supabase.auth.updateUser({
        password: values.password,
      });

      if (passwordError) {
        throw passwordError;
      }

      await acceptStaffInvitation(invitationId, token);

      reset();
      setStatus("success");
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong while accepting the invitation.",
      );
    }
  }

  function goToDashboard() {
    window.location.assign("/dashboard");
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-10 text-foreground antialiased selection:bg-primary/20 selection:text-primary transition-colors duration-300 sm:px-6">
      <div className="pointer-events-none fixed -left-32 -top-32 h-112 w-md rounded-full bg-sky-400/15 blur-3xl dark:bg-sky-500/15" />
      <div className="pointer-events-none fixed -bottom-32 -right-32 h-112 w-md rounded-full bg-indigo-400/15 blur-3xl dark:bg-indigo-500/15" />
      <div className="pointer-events-none fixed left-1/2 top-1/2 h-112 w-md -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-400/10 blur-3xl dark:bg-teal-500/10" />

      <section className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-white/75 bg-white/80 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.09),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 dark:border-white/15 dark:bg-neutral-950/75 dark:shadow-[0_28px_72px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.1)] sm:rounded-[32px] sm:p-8">

        {status === "form" && (
          <div className="space-y-6">
            <div className="text-center">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/80 bg-white/80 text-brand-700 shadow-[0_8px_24px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-sky-300 dark:shadow-[0_10px_28px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.12)]">
                <KeyRound className="h-6 w-6" strokeWidth={1.8} />
              </div>

              <h1 className="text-2xl font-semibold tracking-[-0.03em] text-foreground dark:text-white">
                Set your password
              </h1>

              <p className="mt-2 text-[13.5px] leading-relaxed tracking-[-0.01em] text-muted-foreground">
                Create a secure password to finish accepting your clinic
                invitation.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="password"
                  className="block text-[13px] font-medium tracking-[-0.01em] text-foreground/90 dark:text-white/90"
                >
                  Password
                </label>

                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Enter a strong password"
                    disabled={isSubmitting}
                    {...register("password", {
                      required: "Please enter a password.",
                      minLength: {
                        value: 8,
                        message: "Password must be at least 8 characters.",
                      },
                    })}
                    className="h-11 w-full rounded-xl border border-black/10 bg-white/70 px-3.5 pr-11 text-[13.5px] tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 hover:bg-white/85 focus:border-primary/40 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/15 dark:border-white/10 dark:bg-white/6 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] dark:hover:bg-white/8 dark:focus:border-sky-400/40 dark:focus:bg-white/10 dark:focus:ring-sky-400/15"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-muted-foreground transition-colors hover:text-foreground dark:hover:text-white"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" strokeWidth={1.8} />
                    ) : (
                      <Eye className="h-4 w-4" strokeWidth={1.8} />
                    )}
                  </button>
                </div>

                {errors.password && (
                  <p className="text-xs text-rose-600 dark:text-rose-300">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="confirmPassword"
                  className="block text-[13px] font-medium tracking-[-0.01em] text-foreground/90 dark:text-white/90"
                >
                  Confirm password
                </label>

                <div className="relative">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Re-enter your password"
                    disabled={isSubmitting}
                    {...register("confirmPassword", {
                      required: "Please confirm your password.",
                      validate: (value) =>
                        value === getValues("password") ||
                        "Passwords do not match.",
                    })}
                    className="h-11 w-full rounded-xl border border-black/10 bg-white/70 px-3.5 pr-11 text-[13.5px] tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 hover:bg-white/85 focus:border-primary/40 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/15 dark:border-white/10 dark:bg-white/6 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] dark:hover:bg-white/8 dark:focus:border-sky-400/40 dark:focus:bg-white/10 dark:focus:ring-sky-400/15"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword((prev) => !prev)
                    }
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                    className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-muted-foreground transition-colors hover:text-foreground dark:hover:text-white"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4" strokeWidth={1.8} />
                    ) : (
                      <Eye className="h-4 w-4" strokeWidth={1.8} />
                    )}
                  </button>
                </div>

                {errors.confirmPassword && (
                  <p className="text-xs text-rose-600 dark:text-rose-300">
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-2xl border border-rose-500/20 bg-rose-500/10 px-3.5 py-3 text-[13px] font-medium text-rose-600 backdrop-blur-md dark:border-rose-400/20 dark:bg-rose-500/15 dark:text-rose-300"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary/90 px-5 text-[13.5px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_10px_24px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:scale-[1.01] hover:bg-primary active:scale-[0.99] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50 dark:shadow-[0_10px_28px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.2)]"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Setting password...</span>
                  </>
                ) : (
                  <>
                    <span>Set password and accept invitation</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.85} />
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {isSubmitting && (
          <div className="py-6 text-center">
            <div className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/80 bg-white/80 text-brand-700 shadow-[0_8px_24px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-sky-300 dark:shadow-[0_10px_28px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.12)]">
              <Loader2 className="h-7 w-7 animate-spin" strokeWidth={1.9} />
            </div>

            <h1 className="text-xl font-semibold tracking-tight text-foreground dark:text-white">
              Setting up your account
            </h1>

            <p className="mt-2 text-[13.5px] leading-relaxed tracking-[-0.01em] text-muted-foreground">
              Please wait while we configure your password and activate your
              clinic membership.
            </p>
          </div>
        )}

        {status === "success" && (
          <div className="py-2 text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 shadow-[0_8px_24px_rgba(16,185,129,0.12),inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md dark:border-emerald-400/20 dark:bg-emerald-400/15 dark:text-emerald-300 dark:shadow-none">
              <CheckCircle2 className="h-8 w-8" strokeWidth={1.8} />
            </div>

            <h1 className="text-2xl font-semibold tracking-tight text-foreground dark:text-white">
              Invitation accepted!
            </h1>

            <p className="mt-2 text-[13.5px] leading-relaxed tracking-[-0.01em] text-muted-foreground">
              Your clinic membership is ready. You can now access your clinic
              workspace.
            </p>

            <button
              type="button"
              onClick={goToDashboard}
              className="mt-7 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary/90 px-5 text-[13.5px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_10px_24px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:scale-[1.01] hover:bg-primary active:scale-[0.99] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20 dark:shadow-[0_10px_28px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.2)]"
            >
              <span>Go to dashboard</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.85} />
            </button>
          </div>
        )}

        {status === "error" && (
          <div className="py-2 text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-rose-500/20 bg-rose-500/10 text-rose-600 shadow-[0_8px_24px_rgba(225,29,72,0.12),inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-md dark:border-rose-400/20 dark:bg-rose-500/15 dark:text-rose-300 dark:shadow-none">
              <MailWarning className="h-8 w-8" strokeWidth={1.8} />
            </div>

            <h1 className="text-2xl font-semibold tracking-tight text-foreground dark:text-white">
              Unable to accept invitation
            </h1>

            <p className="mt-2 text-[13.5px] leading-relaxed tracking-[-0.01em] text-muted-foreground">
              {errorMessage}
            </p>

            <div className="mt-6 rounded-2xl border border-black/5 bg-white/60 px-4 py-3 text-[12px] leading-relaxed tracking-[-0.01em] text-muted-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/4 dark:shadow-none">
              Please verify that your invitation link hasn&apos;t expired or
              contact your clinic administrator for a new invite.
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
