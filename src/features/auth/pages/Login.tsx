
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  LoaderCircle,
} from "lucide-react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { signIn } from "../services/authService";
import { setSession } from "../authSlice";
import { toast } from "sonner";
import { useAppDispatch } from "../../../app/store";
import { loginSchema, type LoginFormValues } from "../types/type";

const inputClass = `
  w-full rounded-xl border border-input
  bg-muted/60 py-3.5 pl-11 pr-4
  text-sm text-foreground placeholder:text-muted-foreground
  outline-none transition-all duration-200
  focus:border-primary focus:bg-card
  focus:ring-4 focus:ring-primary/10
  aria-[invalid=true]:border-destructive
  aria-[invalid=true]:focus:ring-destructive/10
`;

const labelClass = "mb-2 block text-sm font-medium text-foreground";
const errorClass = "mt-2 text-xs font-medium text-destructive";

export default function Login() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (values: LoginFormValues) => {
    try {
      setIsSubmitting(true);

      const data = await signIn(values.email, values.password);

      dispatch(setSession(data.session));
      toast.success("Welcome back!");
      navigate("/dashboard", { replace: true });
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full">
      <div className="mb-8">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-3 py-1.5">
          <span className="size-1.5 rounded-full bg-primary" />

          <span className="text-[11px] font-medium tracking-wide text-muted-foreground">
            YOUR CLINIC, YOUR CARE
          </span>
        </div>

        <h1 className="auth-display text-4xl font-semibold tracking-tight text-foreground sm:text-[42px]">
          Welcome back<span className="text-primary">.</span>
        </h1>

        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Sign in to your account and get back to
          <br className="hidden sm:block" /> taking care of your clinic.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email address
          </label>

          <div className="group relative">
            <Mail
              className="pointer-events-none absolute left-3.5 top-1/2 size-4.5 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary"
              aria-hidden="true"
            />

            <input
              id="email"
              {...register("email")}
              type="email"
              autoComplete="email"
              placeholder="doctor@example.com"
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

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label htmlFor="password" className={labelClass}>
              Password
            </label>
          </div>

          <div className="group relative">
            <LockKeyhole
              className="pointer-events-none absolute left-3.5 top-1/2 size-4.5 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary"
              aria-hidden="true"
            />

            <input
              id="password"
              {...register("password")}
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              aria-invalid={!!errors.password}
              aria-describedby={
                errors.password ? "password-error" : undefined
              }
              className={`${inputClass} pr-12`}
            />

            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="
                absolute right-3 top-1/2 flex size-8 -translate-y-1/2
                items-center justify-center rounded-lg
                text-muted-foreground transition-colors
                hover:bg-secondary hover:text-foreground
                focus-visible:outline 
                focus-visible:outline-offset-1 focus-visible:outline-primary
              "
            >
              {showPassword ? (
                <EyeOff className="size-4.5" aria-hidden="true" />
              ) : (
                <Eye className="size-4.5" aria-hidden="true" />
              )}
            </button>
          </div>

          {errors.password && (
            <p id="password-error" className={errorClass}>
              {errors.password.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="
            group flex w-full items-center justify-center gap-2
            rounded-xl bg-primary py-3.5
            text-sm font-semibold text-primary-foreground
            shadow-[0_6px_18px_rgba(88,127,166,0.16)]
            transition-all duration-200
            hover:-translate-y-0.5 hover:bg-primary/90
            hover:shadow-[0_10px_24px_rgba(88,127,166,0.22)]
            focus-visible:outline 
            focus-visible:outline-offset-2 focus-visible:outline-primary
            disabled:cursor-not-allowed disabled:opacity-60
            disabled:hover:translate-y-0
          "
        >
          {isSubmitting ? (
            <>
              <LoaderCircle className="size-4 animate-spin" />
              Signing in...
            </>
          ) : (
            <>
              Sign in
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </>
          )}
        </button>
      </form>

      <div className="my-7 flex items-center gap-4">
        <div className="h-px flex-1 bg-border" />

        <span className="text-[11px] text-muted-foreground">
          NEW TO VITALA?
        </span>

        <div className="h-px flex-1 bg-border" />
      </div>

      <Link
        to="/register"
        className="
          group flex w-full items-center justify-between
          rounded-xl border border-border bg-card
          px-4 py-3.5 text-sm font-medium text-foreground
          transition-all duration-200
          hover:border-primary/40 hover:bg-primary/5
          focus-visible:outline 
          focus-visible:outline-offset-2 focus-visible:outline-primary
        "
      >
        <span>Create a new account</span>

        <ArrowRight
          className="size-4 text-muted-foreground transition-all duration-200 group-hover:translate-x-1 group-hover:text-primary"
          aria-hidden="true"
        />
      </Link>

      <p className="mt-6 text-center text-xs leading-5 text-muted-foreground">
        By continuing, you agree to our{" "}
        <span className="font-medium text-foreground">Terms of Service</span>
        {" "}and{" "}
        <span className="font-medium text-foreground">Privacy Policy</span>.
      </p>
    </div>
  );
}
