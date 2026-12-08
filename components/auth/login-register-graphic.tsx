import Image from "next/image";

export function LoginRegisterGraphic() {
  return (
    <aside className="hidden lg:flex lg:flex-col min-h-screen bg-[#F4F4F0] dark:bg-[#171717] p-12 xl:p-16 select-none transition-colors">
      <div className="flex items-center py-0.5">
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

      <div className="my-auto flex flex-col gap-6 max-w-xl">
        <h2
          className="font-heading font-bold tracking-[-0.035em] leading-[1.06] text-[#18181B] dark:text-[#EDEDED]"
          style={{ fontSize: "clamp(2.45rem, 3.6vw, 3.6rem)" }}
        >
          Every batch, roll call, and monthly fee{" "}
          <span className="text-[#52525B] dark:text-[#A3A3A3]">
            in one ruled register.
          </span>
        </h2>

        <p className="text-base xl:text-lg leading-[1.65] text-[#52525B] dark:text-[#A3A3A3] max-w-lg">
          Built for independent tuition teachers and coaching classes who want clear records without paper clutter or scattered chats.
        </p>
      </div>
    </aside>
  );
}
