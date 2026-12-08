import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { createClient } from "@/utils/supabase/server";
import { LoginForm } from "./login-form";
import { LoginRegisterGraphic } from "@/components/auth/login-register-graphic";
import { ThemeToggle } from "@/components/shared/theme-toggle";

interface LoginPageProps {
  searchParams: Promise<{
    error?: string;
  }>;
}

function LoginSkeleton() {
  return (
    <div className="min-h-dvh grid grid-cols-1 lg:grid-cols-2 bg-[#FBFBF9] dark:bg-[#121212]">
      <div className="hidden lg:block bg-[#F4F4F0] dark:bg-[#171717]" />
      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-[400px] flex flex-col gap-6 animate-pulse">
          <div className="h-9 w-3/4 rounded-lg bg-[#F4F4F0] dark:bg-[#1C1C1C]" />
          <div className="h-4 w-full rounded bg-[#F4F4F0] dark:bg-[#1C1C1C]" />
          <div className="h-12 w-full rounded-xl bg-[#F4F4F0] dark:bg-[#1C1C1C]" />
          <div className="h-12 w-full rounded-xl bg-[#F4F4F0] dark:bg-[#1C1C1C]" />
          <div className="h-12 w-full rounded-xl bg-[#F4F4F0] dark:bg-[#1C1C1C]" />
          <div className="h-12 w-full rounded-xl bg-[#EAEAE6] dark:bg-[#262626]" />
        </div>
      </div>
    </div>
  );
}

async function LoginContent({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/batches");
  }

  return (
    <div className="min-h-dvh grid grid-cols-1 lg:grid-cols-2 bg-[#FBFBF9] dark:bg-[#121212] text-[#18181B] dark:text-[#EDEDED] transition-colors">
      <LoginRegisterGraphic />

      <main className="min-h-dvh flex flex-col justify-between px-6 sm:px-10 lg:px-14 py-6 lg:py-8">
        <header className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="lg:hidden inline-flex items-center hover:opacity-85 transition-opacity py-0.5"
          >
            <Image
              src="/dark-logo.webp"
              alt="Scribadoo"
              width={120}
              height={26}
              priority
              className="block dark:hidden h-6 w-auto object-contain"
            />
            <Image
              src="/light-logo.webp"
              alt="Scribadoo"
              width={120}
              height={26}
              priority
              className="hidden dark:block h-6 w-auto object-contain"
            />
          </Link>

          <Link
            href="/"
            className="hidden lg:inline-flex items-center gap-1.5 text-sm font-medium text-[#52525B] dark:text-[#A3A3A3] hover:text-[#18181B] dark:hover:text-[#EDEDED] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to home</span>
          </Link>

          <ThemeToggle />
        </header>

        <section className="my-auto py-8 sm:py-10">
          <LoginForm initialError={params?.error ?? null} />
        </section>

        <footer className="flex items-center justify-end gap-5 text-sm text-[#52525B] dark:text-[#A3A3A3]">
          <Link
            href="/privacy"
            className="hover:text-[#18181B] dark:hover:text-[#EDEDED] transition-colors"
          >
            Privacy
          </Link>
          <Link
            href="/terms"
            className="hover:text-[#18181B] dark:hover:text-[#EDEDED] transition-colors"
          >
            Terms
          </Link>
        </footer>
      </main>
    </div>
  );
}

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <Suspense fallback={<LoginSkeleton />}>
      <LoginContent searchParams={searchParams} />
    </Suspense>
  );
}
