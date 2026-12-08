"use client";

import { useState, useCallback, FormEvent } from "react";
import { Eye, EyeOff } from "lucide-react";
import { signIn, signUp } from "@/app/auth/actions";
import { createClient } from "@/utils/supabase/client";
import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";
import { LoadingSpinner } from "@/components/shared/loading-spinner";

interface LoginFormProps {
  initialError?: string | null;
}

export function LoginForm({ initialError = null }: LoginFormProps) {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [errorMessage, setErrorMessage] = useState<string | null>(initialError);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setErrorMessage(null);
      setIsSubmitting(true);

      const formData = new FormData(event.currentTarget);

      try {
        const res =
          mode === "signin"
            ? await signIn(formData)
            : await signUp(formData);

        if (res?.error) {
          setErrorMessage(res.error);
          setIsSubmitting(false);
        }
      } catch {
        // Next.js redirect throws internally on successful auth
      }
    },
    [mode]
  );

  const handleGoogleSignIn = useCallback(async () => {
    setErrorMessage(null);
    setIsGoogleLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      setErrorMessage(error.message);
      setIsGoogleLoading(false);
    }
  }, []);

  const handleToggleMode = useCallback(() => {
    setMode((prev) => (prev === "signin" ? "signup" : "signin"));
    setErrorMessage(null);
  }, []);

  const isBusy = isSubmitting || isGoogleLoading;

  return (
    <div className="w-full max-w-[400px] mx-auto flex flex-col gap-7">
      <div className="flex flex-col gap-2">
        <h1 className="font-heading text-3xl sm:text-[2rem] text-[#18181B] dark:text-[#EDEDED] font-bold tracking-[-0.025em] leading-tight">
          {mode === "signin" ? "Sign in to your register" : "Create your teacher account"}
        </h1>
        <p className="text-sm text-[#52525B] dark:text-[#A3A3A3] leading-relaxed">
          {mode === "signin"
            ? "Access your batches, daily roll call, and monthly fee ledger."
            : "Set up your tuition workspace in under a minute."}
        </p>
      </div>

      <GoogleSignInButton
        onClick={handleGoogleSignIn}
        disabled={isBusy}
        isLoading={isGoogleLoading}
      />

      <div className="text-center">
        <span className="text-sm text-[#52525B] dark:text-[#A3A3A3]">
          or continue with email
        </span>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="bg-[#F4F4F0] dark:bg-[#1C1C1C] text-[#18181B] dark:text-[#EDEDED] border border-black/[0.14] dark:border-white/[0.16] p-3.5 rounded-xl text-sm font-medium leading-snug"
        >
          {errorMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {mode === "signup" && (
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="fullName"
              className="text-sm font-medium text-[#18181B] dark:text-[#EDEDED]"
            >
              Full name
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              disabled={isBusy}
              placeholder="e.g. Priya Sharma"
              className="w-full h-12 px-3.5 rounded-xl bg-[#F4F4F0] dark:bg-[#1C1C1C] border border-black/[0.08] dark:border-white/[0.1] text-base sm:text-sm text-[#18181B] dark:text-[#EDEDED] placeholder:text-[#71717A] dark:placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#18181B] dark:focus:border-[#EDEDED] focus:bg-[#FBFBF9] dark:focus:bg-[#161616] transition-colors disabled:opacity-60"
            />
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="email"
            className="text-sm font-medium text-[#18181B] dark:text-[#EDEDED]"
          >
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            disabled={isBusy}
            autoComplete="email"
            placeholder="teacher@example.com"
            className="w-full h-12 px-3.5 rounded-xl bg-[#F4F4F0] dark:bg-[#1C1C1C] border border-black/[0.08] dark:border-white/[0.1] text-base sm:text-sm text-[#18181B] dark:text-[#EDEDED] placeholder:text-[#71717A] dark:placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#18181B] dark:focus:border-[#EDEDED] focus:bg-[#FBFBF9] dark:focus:bg-[#161616] transition-colors disabled:opacity-60"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="password"
            className="text-sm font-medium text-[#18181B] dark:text-[#EDEDED]"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              required
              minLength={6}
              disabled={isBusy}
              autoComplete={
                mode === "signin" ? "current-password" : "new-password"
              }
              placeholder="At least 6 characters"
              className="w-full h-12 pl-3.5 pr-11 rounded-xl bg-[#F4F4F0] dark:bg-[#1C1C1C] border border-black/[0.08] dark:border-white/[0.1] text-base sm:text-sm text-[#18181B] dark:text-[#EDEDED] placeholder:text-[#71717A] dark:placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#18181B] dark:focus:border-[#EDEDED] focus:bg-[#FBFBF9] dark:focus:bg-[#161616] transition-colors disabled:opacity-60"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg flex items-center justify-center text-[#52525B] dark:text-[#A3A3A3] hover:text-[#18181B] dark:hover:text-[#EDEDED] transition-colors cursor-pointer"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={isBusy}
          className="w-full h-12 mt-2 rounded-xl bg-[#18181B] dark:bg-[#EDEDED] hover:bg-[#27272A] dark:hover:bg-[#FAFAFA] text-[#FBFBF9] dark:text-[#121212] text-sm font-semibold transition-colors disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <LoadingSpinner size={16} className="text-[#FBFBF9] dark:text-[#121212]" />
              <span>{mode === "signin" ? "Signing in..." : "Creating account..."}</span>
            </>
          ) : mode === "signin" ? (
            "Sign in"
          ) : (
            "Create teacher account"
          )}
        </button>
      </form>

      <div className="pt-1 flex items-center justify-between text-sm">
        <span className="text-[#52525B] dark:text-[#A3A3A3]">
          {mode === "signin" ? "Don't have an account?" : "Already registered?"}
        </span>
        <button
          type="button"
          onClick={handleToggleMode}
          disabled={isBusy}
          className="font-semibold text-[#18181B] dark:text-[#EDEDED] underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:decoration-[#18181B] dark:hover:decoration-[#EDEDED] transition-colors cursor-pointer disabled:opacity-60"
        >
          {mode === "signin" ? "Create an account" : "Sign in instead"}
        </button>
      </div>
    </div>
  );
}
