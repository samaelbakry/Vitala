
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { registerSchema, type RegisterFormValues } from "../types/type";
import { signUp } from "../services/authService";
import { setSession } from "../authSlice";

import { toast } from "sonner";
import { useAppDispatch } from "../../../app/store";

const inputClass = `
  w-full rounded-xl border border-input
  bg-muted/60 py-3 pl-11 pr-4
  text-sm text-foreground
  outline-none transition-all duration-200
  placeholder:text-muted-foreground
  focus:border-primary focus:bg-card
  focus:ring-4 focus:ring-primary/10
  aria-[invalid=true]:border-destructive
  aria-[invalid=true]:focus:ring-destructive/10
`;

const labelClass = "mb-2 block text-sm font-medium text-foreground";
const errorClass = "mt-1.5 text-xs font-medium text-destructive";

export default function Register() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (values: RegisterFormValues) => {
    try {
      setIsSubmitting(true);

      const data = await signUp(
        values.fullName,
        values.email,
        values.password,
      );

      if (data.session) {
        dispatch(setSession(data.session));
        toast.success("Account created successfully!");
        navigate("/dashboard", { replace: true });
      } else {
        toast.success(
          "Account created! Please check your email to verify your account.",
        );
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Registration failed",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const passwordType = showPassword ? "text" : "password";

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="mb-8">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-3 py-1.5 text-xs font-semibold text-primary">
          <span className="size-1.5 rounded-full bg-primary" />
          Create your Vitala account
        </div>

        <h1 className="auth-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Create your account
        </h1>

        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Set up Vitala for your clinic and manage your work in one place.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <div>
          <label htmlFor="fullName" className={labelClass}>
            Full name
          </label>

          <div className="group relative">
            <UserRound
              aria-hidden="true"
              className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary"
            />

            <input
              id="fullName"
              {...register("fullName")}
              autoComplete="name"
              placeholder="Your full name"
              aria-invalid={!!errors.fullName}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
              className={inputClass}
            />
          </div>

          {errors.fullName && (
            <p id="fullName-error" className={errorClass}>
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email address
          </label>

          <div className="group relative">
            <Mail
              aria-hidden="true"
              className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary"
            />

            <input
              id="email"
              {...register("email")}
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={inputClass}
            />
          </div>

          {errors.email && (
            <p id="email-error" className={errorClass}>
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="password" className={labelClass}>
              Password
            </label>

            <div className="group relative">
              <LockKeyhole
                aria-hidden="true"
                className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary"
              />

              <input
                id="password"
                {...register("password")}
                type={passwordType}
                autoComplete="new-password"
                placeholder="At least 8 characters"
                aria-invalid={!!errors.password}
                aria-describedby={errors.password ? "password-error" : undefined}
                className={`${inputClass} pr-10`}
              />

              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                className="
                  absolute right-3 top-1/2 -translate-y-1/2
                  rounded-md p-1 text-muted-foreground
                  transition-colors hover:bg-secondary hover:text-foreground
                  focus-visible:outline 
                  focus-visible:outline-offset-2 focus-visible:outline-primary
                "
              >
                {showPassword ? (
                  <EyeOff className="size-4" aria-hidden="true" />
                ) : (
                  <Eye className="size-4" aria-hidden="true" />
                )}
              </button>
            </div>

            {errors.password && (
              <p id="password-error" className={errorClass}>
                {errors.password.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="confirmPassword" className={labelClass}>
              Confirm password
            </label>

            <div className="group relative">
              <LockKeyhole
                aria-hidden="true"
                className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary"
              />

              <input
                id="confirmPassword"
                {...register("confirmPassword")}
                type={passwordType}
                autoComplete="new-password"
                placeholder="Repeat password"
                aria-invalid={!!errors.confirmPassword}
                aria-describedby={
                  errors.confirmPassword ? "confirmPassword-error" : undefined
                }
                className={inputClass}
              />
            </div>

            {errors.confirmPassword && (
              <p id="confirmPassword-error" className={errorClass}>
                {errors.confirmPassword.message}
              </p>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="
            flex w-full items-center justify-center gap-2
            rounded-xl bg-primary py-3.5
            text-sm font-semibold text-primary-foreground
            shadow-[0_6px_18px_rgba(88,127,166,0.16)]
            transition-all duration-200
            hover:bg-primary/90 hover:shadow-[0_10px_24px_rgba(88,127,166,0.22)]
            focus-visible:outline 
            focus-visible:outline-offset-2 focus-visible:outline-primary
            disabled:cursor-not-allowed disabled:opacity-50
          "
        >
          {isSubmitting ? "Creating account..." : "Create account"}
        </button>
      </form>

      <p className="mt-7 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-semibold text-primary transition-colors hover:text-primary/80"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
