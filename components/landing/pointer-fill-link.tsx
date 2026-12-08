"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";

interface PointerFillLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  size?: "md" | "lg";
  className?: string;
}

export function PointerFillLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
}: PointerFillLinkProps) {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const [isFilled, setIsFilled] = useState(false);

  const getCoords = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return "50% 50%";
    return `${Math.round(e.clientX - rect.left)}px ${Math.round(e.clientY - rect.top)}px`;
  };

  const openFill = (at: string) => {
    setIsFilled(true);
    if (fillRef.current) {
      gsap.set(fillRef.current, { clipPath: `circle(0% at ${at})` });
      gsap.to(fillRef.current, {
        clipPath: `circle(155% at ${at})`,
        duration: 0.52,
        ease: "power3.out",
        overwrite: true,
      });
    }
  };

  const closeFill = (at: string) => {
    setIsFilled(false);
    if (fillRef.current) {
      gsap.to(fillRef.current, {
        clipPath: `circle(0% at ${at})`,
        duration: 0.42,
        ease: "power3.out",
        overwrite: true,
      });
    }
  };

  const shouldSkipMotion = () =>
    typeof window === "undefined" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const handleEnter = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (shouldSkipMotion() || window.matchMedia("(hover: none)").matches) return;
    openFill(getCoords(e));
  };

  const handleLeave = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (shouldSkipMotion() || window.matchMedia("(hover: none)").matches) return;
    closeFill(getCoords(e));
  };

  const handleFocus = (e: React.FocusEvent<HTMLAnchorElement>) => {
    if (shouldSkipMotion() || !e.currentTarget.matches(":focus-visible")) return;
    openFill("50% 50%");
  };

  const handleBlur = () => {
    if (shouldSkipMotion()) return;
    closeFill("50% 50%");
  };

  const baseStyles =
    variant === "primary"
      ? "bg-[#18181B] dark:bg-[#EDEDED] hover:bg-[#3A3A40] dark:hover:bg-[#D4D4D8] text-[#FBFBF9] dark:text-[#121212]"
      : `bg-[#F4F4F0] dark:bg-[#1E1E1E] hover:bg-[#EAEAE6] dark:hover:bg-[#262626] ${
          isFilled
            ? "text-[#FBFBF9] dark:text-[#121212]"
            : "text-[#18181B] dark:text-[#EDEDED]"
        }`;

  const inkStyles =
    variant === "primary"
      ? "bg-[#3A3A40] dark:bg-[#D4D4D8]"
      : "bg-[#18181B] dark:bg-[#EDEDED]";

  const sizeStyles =
    size === "lg"
      ? "h-14 px-8 rounded-full text-base font-semibold"
      : "h-12 px-7 rounded-full text-base font-semibold";

  return (
    <Link
      ref={btnRef}
      href={href}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      className={`btn-fill inline-flex items-center justify-center transition-colors duration-200 cursor-pointer select-none ${sizeStyles} ${baseStyles} ${className}`}
    >
      <span ref={fillRef} className={`btn-fill__ink ${inkStyles}`} aria-hidden="true" />
      <span className="relative z-10">{children}</span>
    </Link>
  );
}
