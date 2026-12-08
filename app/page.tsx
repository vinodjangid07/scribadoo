import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/utils/supabase/server";
import { SmoothScrollProvider } from "@/components/landing/smooth-scroll-provider";
import { LandingMotionSections } from "@/components/landing/landing-motion-sections";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { SiteFooter } from "@/components/shared/site-footer";

export const instant = false;

export default async function HomePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const teacherName = user
    ? user.user_metadata?.full_name ||
      user.user_metadata?.name ||
      user.email?.split("@")[0] ||
      "Teacher"
    : null;

  const initials = teacherName
    ? teacherName
        .split(" ")
        .map((w: string) => w[0])
        .filter(Boolean)
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "TT";

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Scribadoo",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    url: "https://scribadoo.vinodjangid.site",
    description:
      "Digital attendance register, monthly fee ledger, digital receipt generator, and WhatsApp reminder tool built for tuition teachers and coaching classes.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
  };

  return (
    <SmoothScrollProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="min-h-screen flex flex-col bg-[#FBFBF9] dark:bg-[#121212] text-[#18181B] dark:text-[#EDEDED] selection:bg-[#18181B]/10 dark:selection:bg-[#EDEDED]/15 transition-colors duration-150">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:px-5 focus:py-2.5 focus:rounded-full focus:bg-[#18181B] focus:text-[#FBFBF9] dark:focus:bg-[#EDEDED] dark:focus:text-[#121212] focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>

        {/* Navigation */}
        <header className="w-full sticky top-0 z-40 bg-[#FBFBF9] dark:bg-[#121212]">
          <div className="w-full px-4 sm:px-10 lg:px-14 xl:px-16 py-3.5 sm:py-5 flex items-center justify-between gap-2">
            <Link
              href="/"
              className="flex items-center hover:opacity-85 transition-opacity py-0.5 shrink-0"
            >
              <div className="sm:hidden">
                <Image
                  src="/dark-app-icon.webp"
                  alt="Scribadoo"
                  width={36}
                  height={36}
                  priority
                  className="block dark:hidden h-9 w-9 object-contain rounded-xl"
                />
                <Image
                  src="/light-app-icon.webp"
                  alt="Scribadoo"
                  width={36}
                  height={36}
                  priority
                  className="hidden dark:block h-9 w-9 object-contain rounded-xl"
                />
              </div>

              <div className="hidden sm:block">
                <Image
                  src="/dark-logo.webp"
                  alt="Scribadoo"
                  width={130}
                  height={28}
                  priority
                  className="block dark:hidden h-7 w-auto object-contain"
                />
                <Image
                  src="/light-logo.webp"
                  alt="Scribadoo"
                  width={130}
                  height={28}
                  priority
                  className="hidden dark:block h-7 w-auto object-contain"
                />
              </div>
            </Link>

            {/* Auth actions and theme toggle */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <ThemeToggle />

              {user ? (
                <>
                  <Link
                    href="/dashboard"
                    className="w-9 h-9 sm:w-auto p-0 sm:pl-1 sm:pr-3 rounded-xl bg-[#F4F4F0] dark:bg-[#1C1C1C] hover:bg-[#EDEDEA] dark:hover:bg-[#262626] flex items-center justify-center sm:justify-start gap-2 shrink-0 transition-colors cursor-pointer"
                    title={`Dashboard (${teacherName})`}
                  >
                    <div className="w-7 h-7 rounded-lg bg-[#18181B] dark:bg-[#EDEDED] text-[#FBFBF9] dark:text-[#121212] flex items-center justify-center text-xs font-bold shrink-0">
                      {initials}
                    </div>
                    <span className="hidden sm:inline text-sm font-semibold text-[#18181B] dark:text-[#EDEDED] sm:max-w-[160px] truncate">
                      {teacherName}
                    </span>
                  </Link>

                  <Link
                    href="/dashboard"
                    className="hidden sm:flex h-10 items-center bg-[#18181B] dark:bg-[#EDEDED] hover:bg-[#27272A] dark:hover:bg-[#FAFAFA] text-[#FBFBF9] dark:text-[#121212] text-sm font-semibold px-5 rounded-full transition-colors"
                  >
                    <span className="roll">
                      <span>Dashboard</span>
                      <span aria-hidden="true">Dashboard</span>
                    </span>
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="h-9 sm:h-10 flex items-center text-sm sm:text-base text-[#52525B] dark:text-[#A3A3A3] hover:text-[#18181B] dark:hover:text-[#EDEDED] font-medium px-2.5 sm:px-3.5 rounded-full hover:bg-[#F4F4F0] dark:hover:bg-[#262626] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span className="roll">
                      <span>Sign in</span>
                      <span aria-hidden="true">Sign in</span>
                    </span>
                  </Link>
                  <Link
                    href="/login"
                    className="h-9 sm:h-10 flex items-center bg-[#18181B] dark:bg-[#EDEDED] hover:bg-[#27272A] dark:hover:bg-[#FAFAFA] text-[#FBFBF9] dark:text-[#121212] text-sm sm:text-base font-semibold px-3.5 sm:px-5 rounded-full transition-colors whitespace-nowrap shrink-0"
                  >
                    <span className="roll">
                      <span>Open register</span>
                      <span aria-hidden="true">Open register</span>
                    </span>
                  </Link>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Hero and feature sections */}
        <main id="main-content" className="flex-1 w-full px-6 sm:px-10 lg:px-14 xl:px-16">
          <LandingMotionSections isAuthenticated={Boolean(user)} />
        </main>

        {/* Footer */}
        <SiteFooter />
      </div>
    </SmoothScrollProvider>
  );
}
