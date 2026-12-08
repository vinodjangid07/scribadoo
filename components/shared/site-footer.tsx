import Link from "next/link";
import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="w-full bg-[#F4F4F0] dark:bg-[#1A1A1A] py-12 px-6 sm:px-10 lg:px-14 xl:px-16 text-base text-[#52525B] dark:text-[#A3A3A3]">
      <div className="w-full flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
            <Link href="/" className="flex items-center hover:opacity-85 transition-opacity">
              <Image
                src="/dark-logo.webp"
                alt="Scribadoo"
                width={115}
                height={24}
                className="block dark:hidden h-6 w-auto object-contain opacity-90"
              />
              <Image
                src="/light-logo.webp"
                alt="Scribadoo"
                width={115}
                height={24}
                className="hidden dark:block h-6 w-auto object-contain opacity-90"
              />
            </Link>
            <span>Attendance and fee management for tuition teachers.</span>
          </div>

          <nav aria-label="Legal" className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="hover:text-[#18181B] dark:hover:text-[#EDEDED] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-[#18181B] dark:hover:text-[#EDEDED] transition-colors"
            >
              Terms of Service
            </Link>
          </nav>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <span>
            Built &amp; designed by{" "}
            <a
              href="https://vinodjangid.site"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 text-[#18181B] dark:text-[#EDEDED] hover:opacity-75 transition-opacity font-medium"
            >
              Vinod Jangid
            </a>
          </span>
          <span>&copy; 2026 Scribadoo</span>
        </div>
      </div>
    </footer>
  );
}
